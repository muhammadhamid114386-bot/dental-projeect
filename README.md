# Lumora Dental Clinic — frontend demo

A client-shareable design reference built with Next.js, React and TypeScript. The supplied Lumora homepage is the locked visual reference; its individual artwork is reused in real responsive components.

**This is a frontend-only demo.** There is no database, application API, staff authentication, admin dashboard, inbox, email service or real scheduling. Both forms display a thank-you message in the browser. Nothing entered in them is transmitted or saved.

The user's latest frontend-only instruction supersedes the backend/admin requirements in the original starter brief preserved under `source-assets/`.

## Local development

Requires Node 24+.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Build and preview the static website

```sh
npm run build
npm start
```

The deployable website is the **`out/` folder**. It contains only static HTML, CSS, JavaScript, fonts and images. `npm start` runs a small local static-file preview utility; it has no application endpoints or data storage. A production Node server is not required to host the exported website.

## Vercel

Import the connected GitHub repository. Use the Next.js framework preset, Node 24 or newer and build command `npm run build`. The production deployment currently reports Node 26.x. Leave the Vercel **Output Directory override disabled** (the Next.js adapter uses its default `.next` build metadata and detects the static export). Do not override the Next.js output directory to `out`; that causes `NEXT_NO_ROUTES_MANIFEST`. The exported files in `out/` are for ordinary static hosts and the local preview. Framework/build settings are declared in `vercel.json`.

No database, authentication or email environment variables are needed. Old `DATABASE_PATH`, `DEMO_MODE` and storage settings can be removed from Vercel; the application no longer reads them. `SITE_URL` is optional and only sets build-time metadata. When absent, the Vercel production URL is used automatically, with the known production alias as a local-build fallback. The demo sends a `noindex, nofollow` meta directive on every public page. Its `robots.txt` lets general search crawlers read that directive while explicitly blocking OAI-SearchBot and GPTBot. The sitemap has no indexable URLs.

Pushing to the linked branch triggers Vercel's normal automatic deployment. There are no filesystem writes, SQLite files or application server functions in the static export, so the former `/var/task/data` initialization error cannot occur in this version.

## Demo interactions

- `/`: approved blue-and-white composition with a taller hero, supplied porcelain tooth, floating fixed capsule navigation, hover-open desktop service menu, service feature, trust ribbon, About, services and coordinated supporting sections.
- The homepage treatment explorer switches between four care goals with pointer or keyboard controls and links to the relevant service or dummy appointment flow. A first-visit guide adds simple preparation prompts.
- `/about`, `/services`, and four treatment guides with consultation steps, individual FAQs and preselected appointment links.
- `/book`: a browser-only service/date/time/details/review walkthrough. Sample times are fixed illustrations; fields contain dummy defaults. Submit shows **“Thank you!”** and clears the entered details. Reloading resets the demo.
- `/contact`: dummy fields and a browser-only thank-you message. No email or message is created.
- `/team` explains the care roles and labels its generated portrait as illustrative. `/patient-stories` contains clearly labeled fictional visit scenarios.
- `/privacy`, `/terms`: describe the frontend demo accurately.
- Search, dropdowns, FAQ, mobile menu and keyboard controls work. Smooth anchor scrolling, a scroll progress line and section entrances respect reduced motion. A skippable desktop welcome animation uses one session flag to avoid repeating.

`/admin` and `/api/*` have been removed and return the normal not-found response.

## Verification

Build before running browser tests; they exercise the actual exported files, not a Next.js application server.

```sh
npm run lint
npm run typecheck
npm run build
npm run test:static
npm test
```

Browser tests use installed Windows Chrome and Edge. Adjust paths in `playwright.config.ts` on another system. The tests check navigation, forms, the absence of form network writes/cookies/local storage, reload reset, validation, accessibility, intro behavior, 404s and removal of application endpoints.

With `npm start` running, `node scripts/visual-check.mjs` captures ten responsive widths and a reference comparison. Reports, screenshots and traces are ignored artifacts. See `docs/TEST_REPORT.md` and `docs/VISUAL_REVIEW.md`.

## Assets and content

`ASSET_MANIFEST.md` maps every supplied image to its preserved original and optimized WebP derivative and records the generated team portrait. `npm run assets` rebuilds the supplied image derivatives at development time. The local variable font is included with its license.

Clinic scenes are concept visuals. No real clinic location, staff identity, patient review or business credentials are invented. The project is a design reference for prospective clients, not a functioning healthcare service.

Muhammad Hamid confirmed this is his self-directed design and development demo and approved a subtle public credit. The homepage labels it as a concept; the About page explains the scope and links to the [verified Lumora project case study](https://itshamid.com/work/lumora-dental/). The footer links to his [portfolio](https://itshamid.com/) with `rel="nofollow"`. See [the attribution report](docs/project-attribution-report.md) and [portfolio integration record](docs/portfolio-integration.md).
