# Lumora project attribution and search report

Reviewed 14 December 2026. Status words describe this repository and the checks below, not search-engine indexing outcomes.

## Classification and permission

| Item | Status | Evidence and decision |
| --- | --- | --- |
| Project identity | VERIFIED | Lumora Dental Clinic is a frontend-only design reference for prospective clients, per README, the user's earlier scope instruction and the existing [portfolio case study](https://itshamid.com/work/lumora-dental/). |
| Project classification | VERIFIED | Type A, self-directed portfolio concept. It is not an operating dental clinic. |
| Ownership and role | VERIFIED | Owner confirmed in this session that Muhammad Hamid designed and developed this demo. The existing case study describes the same role. |
| Public attribution approval | VERIFIED | Owner confirmed in this session that public credit may be published for the self-directed demo. |
| White-label or client restriction | NOT APPLICABLE | No client or agency arrangement was identified for this concept. |

## Applied work

| Area | Status | Result |
| --- | --- | --- |
| Visible credit | IMPLEMENTED | Footer says “Independent website concept by Muhammad Hamid” and links the name to `https://itshamid.com/` with `rel="nofollow"`. |
| Project explanation | IMPLEMENTED | Existing About page explains the concept, the four guides, sample appointment flow and its limits. It links “Read the Lumora project case study” to the verified `https://itshamid.com/work/lumora-dental/` with `rel="nofollow"`. No standalone promotion page was added. |
| Demo disclosure | IMPLEMENTED | The homepage hero visibly says “Independent website concept · No real appointments.” The About page and footer explain that the clinic is not operating. Form notices and fictional-story labels remain in place. |
| Metadata | IMPLEMENTED | All 13 HTML routes have route-specific titles, descriptions, absolute production canonicals, Open Graph URLs/images and Twitter cards. The document language remains English. |
| Canonical host | VERIFIED | `https://dental-projeect-itshamid-com.vercel.app/` is the production URL supplied by the owner and returned HTTP 200 in the baseline check. `SITE_URL` can override it for a future confirmed production domain. |
| Robots and indexability | IMPLEMENTED | Every HTML route retains `noindex, nofollow`. `robots.txt` lets general search crawlers read the meta directive while blocking OAI-SearchBot and GPTBot. The XML sitemap remains empty because no Lumora route is intended for indexing. |
| Structured data | IMPLEMENTED | Homepage has a visible-content-matched `CreativeWork` declaration with Muhammad Hamid as creator. No LocalBusiness, dentist, rating, address or clinic credentials were invented. |
| Analytics | NOT APPLICABLE | No application analytics existed; none were added for portfolio-link tracking. |

The indexing decision reflects the fictional clinic and sample appointment content. [Google's noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing) states that a crawler must be able to access the page to read its noindex rule. [OpenAI's crawler guidance](https://developers.openai.com/api/docs/bots) distinguishes search from model-training crawler preferences. The [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) does not treat a sitemap as a way to exclude a URL. The links are human-visible attribution and use the qualified relationship described in [Google's outbound-link guidance](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links).

## Verification

- **VERIFIED:** `npm run lint` and `npm run typecheck` passed.
- **VERIFIED:** `npm run build` exported 13 public HTML pages and static metadata routes.
- **VERIFIED:** `npm run test:static` checked unique titles and descriptions, production canonicals, `noindex`, Open Graph URLs, CreativeWork JSON, qualified portfolio link, crawlable robots rule, empty sitemap and removal of backend routes.
- **VERIFIED:** `npm run test:e2e` passed 30 Chrome and Edge browser checks covering public routes, navigation, dummy forms, no network/storage writes, keyboard behavior and automated accessibility checks.
- **NOT VERIFIED:** Search engine indexing, referral traffic, backlink counting and ranking changes were not measured or claimed.

## Files changed

`src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/robots.ts`, the nine inner-page route files, `src/components/Home.tsx`, `src/components/Footer.tsx`, `src/app/editorial.css`, `src/app/responsive.css`, `scripts/check-static.mjs`, `README.md`, this report and `docs/portfolio-integration.md`.

## Owner review after deployment

1. Confirm the footer credit, About explanation and portfolio/case-study destinations match the approved wording.
2. Open the production homepage and a service page; inspect their title, canonical and `noindex` meta tags.
3. Check `robots.txt` allows general crawlers, blocks OAI-SearchBot and GPTBot, and `sitemap.xml` lists no URLs while this remains a fictional clinic demo.
4. Keep the portfolio case study accurate as the demo evolves. Do not submit this noindex concept to indexing tools merely to create a backlink.
5. If the site becomes a real clinic project, first verify business identity, clinicians, imagery rights, content, forms and consent. Then revisit indexing, LocalBusiness data and sitemap policy with the owner.

**Remaining limitations:** The static site does not take bookings or receive messages. Search engines may process `noindex` on their own schedule; this repository cannot prove when they have done so. No owner approval remains outstanding for this scoped release.
