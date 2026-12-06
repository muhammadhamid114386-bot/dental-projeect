# Validation report

Final verification: December 6, 2026. Run on Windows with Node 24.18.0 and Next.js 16.5.0. Results describe the local implementation, not a public deployment or real clinic operation.

| Check | Result |
| --- | --- |
| `npm run build` | Passed; all public, service, booking and admin routes compiled. No outstanding build warnings. |
| `npm run typecheck` | Passed |
| `npm run lint` | Passed; generated Next.js/test report directories excluded |
| `npm test` | 7 backend tests passed, including the Vercel storage guard |
| `npm run test:e2e` | 20 browser tests passed: 10 each in installed Chrome and Edge |
| Final regression after font/loading refinements | Full suite rerun: all 20 browser tests passed, including loaded-font assertions |
| `node scripts/production-smoke.mjs` | Passed: fresh live database starts with intake closed, public admin access is denied, staff authentication succeeds, session has Secure/HTTP-only/SameSite Strict flags, security headers present |
| `node scripts/visual-check.mjs` | 10 widths; one H1, no page errors, no missing main images, no horizontal overflow |
| `node scripts/motion-check.mjs` | 12 animation targets in scroll sample; zero in reduced motion; no console errors |
| `npm audit` | Zero known vulnerabilities in installed dependency graph at audit time |

## Covered behavior

Public route HTTP responses and custom 404; service detail navigation; actual service search; dropdown Escape handling; mobile menu navigation/Escape/focus containment; booking wizard validation and persisted demo request; conflict rejection; contact inbox persistence; authorization failures for unsigned users; cross-origin mutation rejection; spam/invalid input rejection; staff sign-in/confirmation/audit/logout; receptionist settings denial; settings/service visibility persistence; skippable intro and per-session bypass.

Backend tests additionally cover salted password verification and expired/forged sessions, slot release on cancellation, transactional reschedule rollback, rejected future completion, past/invalid/blocked dates, disabled intake, persistent rate limits, schema bounds/consent and audit creation.

Automated axe checks on `/`, `/book`, `/contact`, `/admin` found no violations in WCAG 2 A/AA, 2.1 A/AA and 2.2 AA tags. Keyboard menu use was exercised separately. This does not replace a manual screen-reader accessibility audit.

## Production performance sample

After removing a homepage fallback that caused a layout jump and preloading the local variable font, the production browser sample measured:

| Viewport | LCP | Cumulative layout shift | Sample interaction event durations |
| --- | --- | --- | --- |
| 390 px | 1.580 s | 0.00162 | 40–56 ms |
| 1440 px | 0.588 s | 0.00857 | No events above the observer threshold were reported |

These are local synthetic measurements with no CPU/network throttling and reduced motion. Event durations are not field INP. Public hosting, real networks, physical devices and field Core Web Vitals remain to be verified. The desktop intro is intentionally excluded from the reduced-motion page sample and is independently tested for skip/repeat behavior.

## Verification limits / launch requirements

Safari/WebKit and Firefox were not available/run; Chrome and Edge are both Chromium-based. No HTTPS proxy deployment, Docker build, provider email/SMS delivery, password recovery service, backup restoration drill or actual clinic data was tested. No notification provider is integrated. The full persistence workflow requires one Node 24 instance with persistent disk. Vercel supports the public website with online intake/staff operations disabled until a hosted database adapter is added.

Real clinic contact/location/hours/services, real staff profiles, consented testimonials, retention/deletion procedure and legal policy review remain owner inputs. Staff creation is a local operator command; no default password is included. Use a new production database when leaving demo mode.

Artifacts are in ignored `artifacts/`, including screenshots, visual/motion/performance reports, and a production smoke report. Browser traces/reports live under ignored `test-results/` and `playwright-report/`.

## Vercel filesystem regression

The reported deployment crashed in `mkdir('/var/task/data')` because layout/page reads initialized local SQLite. `VERCEL=1` now stops SQLite access before any filesystem operation. Public settings/catalog reads return safe supplied defaults, forms are disabled, staff access shows setup pending, write APIs return 503, and stale/forged cookies cannot activate staff operations. `STORAGE_MODE=disabled` supports the same mode on other hosts without persistent disk. There is no `/tmp` database workaround or fake persistence.

Validation for this fix: lint, TypeScript and seven backend tests passed; a production build made with `VERCEL=1` passed. `npm run test:vercel` verified 14 page responses, the custom 404, empty availability, protected APIs, rejected mutations, disabled forms, absence of a password form, zero browser runtime errors and no database directory creation. Its actual homepage screenshot was inspected at the reference width. Local booking/admin regressions are covered by the Chrome/Edge browser suite.
