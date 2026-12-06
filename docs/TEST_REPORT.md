# Frontend demo verification

This report concerns the current frontend-only scope. Previous booking persistence, staff, database and API implementations have been removed at the user's explicit request.

## Required checks

- Lint and TypeScript checks.
- Next.js static export: 13 public pages, four generated service-detail routes, custom 404 and static metadata files.
- `npm run test:static` verifies the exported pages and absence of admin/API/database/auth files. It also scans application source for form network calls, persistent form storage and server-only APIs.
- Browser tests run against `out/` using a static file server, in Chrome and Edge. Coverage includes every page, loaded font, dropdown/search, mobile keyboard focus, sample booking, sample contact, validation, FAQ, accessibility and welcome intro.
- Form tests assert that clicking submit creates no HTTP write or API request, no cookies and no local-storage entries. Reloading resets the interaction; custom entered details are not retained.
- Visual review compares the real exported homepage to the supplied reference and checks responsive widths.

## Results — December 6, 2026

| Check | Result |
| --- | --- |
| `npm run build` | Passed; all page routes are static or statically generated, with no dynamic functions |
| `npm run test:static` | Passed; 13 pages, removed backend files/endpoints, direct image files and static navigation payloads verified |
| `npm run lint` / `npm run typecheck` | Passed |
| `npm test` | 28 passed across Chrome and Edge, including all four service booking links and reduced-motion behavior |
| Automated axe checks | No violations for the selected WCAG A/AA tags across all 13 pages at desktop width |
| Responsive screenshots | All 13 public routes at 320, 390, 768 and 1440 px, with no horizontal overflow, missing images or page errors |
| Homepage scroll probe | 34 section entrances observed, with zero when reduced motion was enabled |

The form checks confirmed no HTTP write/API calls, application cookies or local-storage values from submitting the forms. Submitted custom values disappear on reset/reload. No backend services or provider integrations are required or represented as live.

The floating-header update also verifies fixed top spacing through desktop/mobile scrolling, hover-only menu opening, pointer transitions into/out of the menu, Escape and keyboard access, and pointer/keyboard treatment selection with the correct demo service preselected. The hero is approximately 92–120 px taller on desktop and 62 px taller on mobile than the earlier version.

## Scope limits

Chrome and Edge are both Chromium-based; Safari/WebKit and Firefox are not covered. Local synthetic performance is not a field Core Web Vitals guarantee. Contact/booking are intentionally dummy interactions. The host may keep ordinary website access logs; the application has no patient/contact record storage.

The welcome animation uses a non-personal session flag. Form fields use browser memory while displayed, with no application persistence. Supplied imagery remains concept art.
