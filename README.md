# Lumora Dental Clinic

A complete Next.js 16 / React 19 / TypeScript implementation of the supplied locked Lumora design, with a working appointment-request flow and authenticated staff dashboard. The preview starts in **demo mode**. It persists test requests; it does not arrange real care or send email.

## Run locally

Requires **Node 24+** (uses built-in `node:sqlite`).

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). `SITE_URL` must match the exact browser origin; public and staff mutations reject other origins. `localhost` and `127.0.0.1` are different origins.

The database and first migration initialize on the first request. Runtime data lives in ignored `data/lumora.sqlite`. On a fresh demo database the illustrative schedule is Monday–Saturday, 09:00–17:00, with 30-minute request slots. These are test settings, not published clinic hours.

## Create your staff account

```powershell
npm run admin:create
```

Enter your staff email, `admin` or `receptionist`, and a unique password of at least 14 characters. Password entry is hidden on an interactive terminal. No default password, public registration, or account is included in source. The command reads `.env.local`, including `DATABASE_PATH`. Sign in at `/admin`.

Admins manage settings and service copy. Receptionists manage requests and enquiries, but server authorization rejects changes to clinic settings and services. Both roles can review scheduling audit history. Sessions expire after eight hours and are invalidated on logout.

## Pages and behavior

- `/`: locked hero, responsive white capsule navigation, service search/dropdown, supplied 3D artwork, feature ribbon, About, four services, care philosophy, experience, visit steps, FAQ, booking CTA and footer.
- `/about`, `/services`, `/services/teeth-cleaning`, `/services/cavity-treatment`, `/services/dental-implants`, `/services/orthodontics`.
- `/team` and `/patient-stories`: honest empty states until verified profiles and consented stories are supplied.
- `/book`: service → actual configured request availability → contact details/consent → review → persisted request with a reference. Requests remain pending until staff confirm them.
- `/contact`: validated, persisted enquiry inbox. No false delivery or email claims.
- `/admin`: authenticated request management, search/date/service/status filters, confirmation/cancellation/rescheduling/completion, inbox, hours/days/slot capacity/blocked dates, clinic contact settings, service copy/order/visibility and audit log.
- `/privacy`, `/terms`: marked drafts pending clinic/legal review; custom loading, error and not-found pages.

The first desktop session has a 5.2-second skippable introduction with an immediate booking link. Mobile and reduced-motion users bypass it. On-page motion is progressive enhancement; page content is visible without animation or JavaScript. Menu/search dialogs support Escape, backdrop click and keyboard focus containment.

## Persistence and security

The migration is `migrations/001_initial.sql`; `src/lib/db.ts` applies it idempotently. SQLite WAL and `BEGIN IMMEDIATE` transactions serialize reservations. A partial unique index on `(date,time,seat)` for requested/confirmed records enforces capacity at the database layer. Cancelled slots become available again. Closed requests cannot be reopened; future visits cannot be marked complete.

Validation is repeated on the server using Zod. SQL statements use bound parameters. Staff passwords use salted scrypt, and only SHA-256 hashes of random session tokens are persisted. Cookies are HTTP-only, SameSite Strict and Secure in production. Public forms have honeypots, payload limits, consent validation and persistent rate limits. Protected mutations validate both origin and staff role. No secret keys or database credentials are shipped to the browser.

Without a trusted proxy, rate limiting intentionally uses a shared quota. Enable `TRUST_PROXY=true` only behind a proxy that **overwrites** `X-Forwarded-For` and prevents direct access to the origin. For larger public deployments use a dedicated edge rate limiter. This is a single-instance scheduling application, not an electronic medical record system. Do not collect clinical histories here.

## Checks

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
node scripts/visual-check.mjs
npm audit
```

Browser tests launch an isolated demo server on port 3100 with a unique database under ignored `artifacts/`; they never use the preview database. The checked-in configuration uses installed Windows Chrome and Edge. Update executable paths for another OS, or use Playwright-managed browsers. Screenshots, traces and reports are ignored. `scripts/visual-check.mjs` expects the normal preview on port 3000 and captures ten widths plus a reference comparison.

See `docs/TEST_REPORT.md`, `docs/VISUAL_REVIEW.md`, `ASSET_MANIFEST.md`, and `docs/asset-audit.json` for actual validation and imagery details.

## Production deployment

Use a Node 24 server with **persistent local disk**, one running application instance, HTTPS and a reverse proxy. Do not deploy the SQLite database to ephemeral Vercel/serverless storage. A hosted Postgres adapter is required before using multi-instance or serverless hosting; it is not implemented or claimed here.

1. Install with `npm ci`, set environment variables from `.env.example`, and run `npm run build`.
2. Set `SITE_URL` to the exact HTTPS origin; set `DATABASE_PATH` to a persistent absolute path accessible only to the app operator. Configure OS access controls and encrypted disk/backups as appropriate.
3. Start with `npm start`. Terminate TLS at the proxy. The server listens on port 3000 on all interfaces; restrict direct access with the host firewall/proxy.
4. Keep `DEMO_MODE=true` until clinic services, contact details, staff, timezone, hours, privacy/retention and terms are reviewed. Create an admin and review settings in `/admin`.
5. Before switching to `DEMO_MODE=false`, use a **fresh production database path**. On a fresh live database request/enquiry intake and open days are disabled. Create production staff and explicitly configure/enable intake. Existing databases retain their prior settings; changing mode does not silently overwrite them.
6. Add verified phone/email/address via admin, set actual availability and service visibility, then enable intake. Clinic timezone affects all scheduling. No email/SMS provider is currently integrated; staff must communicate confirmation themselves.
7. Back up the SQLite database using its online backup API or a consistent stopped-server snapshot; preserve the WAL if taking raw live file copies. Test restoration. Define and implement the clinic's retention/deletion procedure before real use.

Docker is supplied as an optional deploy recipe (not executed in this environment):

```sh
docker build -t lumora .
docker volume create lumora-data
docker run -d --name lumora -p 127.0.0.1:3000:3000 --mount source=lumora-data,target=/app/data -e SITE_URL=https://your-verified-domain.example -e DEMO_MODE=true lumora
docker exec -it lumora npm run admin:create
```

Replace the illustrative domain with your domain, then configure HTTPS at the reverse proxy. No live domain, public deployment, provider integration, team identity or real patient testimonial is included. Demo pages ask crawlers not to index them. Real `Dentist` structured data is intentionally deferred until the clinic identity/location can be verified.
