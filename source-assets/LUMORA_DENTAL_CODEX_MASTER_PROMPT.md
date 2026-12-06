# LUMORA DENTAL CLINIC — ULTIMATE CODEX MASTER IMPLEMENTATION PROMPT

## 0. ROLE, MISSION, AND NON-NEGOTIABLE INSTRUCTION

You are a senior creative developer, frontend architect, interaction designer, accessibility specialist, and full-stack engineer tasked with building **Lumora Dental Clinic**, a polished, distinctive, premium dental-care website and practical booking/admin experience. This is a production-quality implementation assignment, not a request for a fresh redesign.

**CRITICAL: THE ATTACHED APPROVED LUMORA HOMEPAGE REFERENCE IMAGE IS THE VISUAL SOURCE OF TRUTH.** The user has approved and LOCKED that exact design direction. You MUST reproduce its composition and visual language as faithfully as possible, while making its layout responsive, its interactions functional, and its code maintainable. The reference is the authority for relative placement, hierarchy, white space, rounded shapes, blue-and-white identity, imagery, buttons, cards, and section transitions. The attached individual images are reusable implementation assets, not additional competing design references.

Do not replace this concept with a generic healthcare template, digital agency design, editorial serif layout, dark UI, neon/lime aesthetic, or unrelated 3D/glass UI. Do not substitute invented visuals for available attached assets. You are permitted to improve spacing, responsive interpolation, rendering sharpness, contrast, cropping, hover behavior, loading, accessibility, and implementation details WITHOUT changing the approved visual direction.

Build the website now. Inspect any existing repository first; preserve what is useful. If no application exists, scaffold it. Implement and test, rather than simply writing a proposal. Do not stop after the hero, and do not silently pretend placeholder features are implemented.

## 1. BRAND IDENTITY — LOCKED

- Exact brand name: **Lumora Dental Clinic**.
- Large hero wordmark: **Lumora** (NOT UltraMed).
- Supporting identity: “Dental Clinic”.
- Brand character: clean, polished, modern, confident, premium, gentle, friendly, trustworthy, clinically relevant, visually striking but disciplined.
- Exact core palette:
  - Primary cobalt blue: `#0755D9`.
  - Deep navy: `#081D49`.
  - Pure white: `#FFFFFF`.
  - Ice blue: `#EAF2FC`.
- Allowed supporting shades: restrained tints/shades derived from these four core colors only, chosen for gradients, fine lines, button hovers, shadows, and accessible contrast. Small darker navy support is fine. Avoid introducing green, lime, purple, orange, turquoise, or warm beige as new brand colors.
- Overall finish: predominantly SOLID blue and white planes, tasteful subtle tonal geometry, rounded contours, minimal soft depth, premium porcelain material on tooth objects. NO excessive glassmorphism, aggressive glow, flashing neon, strong reflections, or clutter.
- Use precise, modern sans-serif typography. Preferred: `Plus Jakarta Sans` or `Manrope` for both branded UI and content, adjusting weights/tracking to match the image. Use one coherent variable font family unless the reference absolutely requires an accent. Do NOT introduce an unrelated decorative/italic serif direction.
- All logo/brand/heading/CTA text MUST be actual accessible HTML text or SVG, not embedded in a screenshot.

## 2. ATTACHED REFERENCE AND ASSET INSPECTION — DO THIS FIRST

The user will attach:
1. The **approved Lumora homepage screenshot** (canonical layout reference).
2. Individual generated assets of the hero sculpture, clinic room, and service icon objects.

Scan the repository and attachment/asset directory. Identify the final Lumora-branded reference by its VISUAL content, not solely by its filename. The approved screenshot shows:
- white pill-shaped navigation positioned WITHIN a cobalt-blue hero;
- an enormous white **“Lumora”** wordmark dominating the upper hero;
- centered photorealistic white porcelain 3D molar with a metallic dental scaler on the LEFT and round dental mirror on the RIGHT;
- left-aligned “Advanced Dental Care” copy and two pills;
- a compact white “Featured Service / Teeth Cleaning” card on the RIGHT;
- a slim rounded WHITE trust-feature band overlapping the transition between blue hero and white About section;
- white About section with large modern blue-and-white dental clinic photograph on the LEFT and editorial copy/features/button on the RIGHT;
- light ice-blue Services section with soft upper curve, centered heading and four compact white rounded service cards.

Suggested asset inventory; filenames may be identical or renamed in the attachments. Match by visual appearance and create an asset manifest:

| Suggested filename | Intended role | Handling |
|---|---|---|
| `lumora_dental_clinic_homepage.png` | Visual composition reference ONLY | Never use as flattened webpage background |
| `glossy_tooth_with_dental_instruments.png` | Main hero 3D molar + dental tools | Preserve alpha transparency; object-fit contain; correct layer order |
| `glossy_blue_dental_operatory.png` | About section main clinical room photo | Responsive cropping; rounded corners |
| `futuristic_blue_and_white_dental_clinic.png` | Featured Teeth Cleaning card or secondary clinic visual | Use cropped appropriate focal area |
| `glossy_orbital_teeth_cleaning_icon.png` | Teeth Cleaning service card | Transparent 3D asset |
| `glossy_tooth_protection_shield.png` | Cavity Treatment / restorative card | Transparent 3D asset |
| `premium_3d_dental_implant_icon.png` | Dental Implants card | Transparent 3D asset |
| `glossy_braced_porcelain_tooth_icon.png` | Orthodontics card | Transparent 3D asset |

If a filename is different, match it based on image content. Check resolution, aspect ratio, alpha-channel integrity, edge halos, and asset size. Preserve originals in a source-assets folder; create optimized derivative WebP/AVIF where useful, plus PNG fallback when transparency requires it. Never stretch images. `next/image` or equivalent optimized image rendering is preferred. Do not screenshot or crop the full approved reference as the final site UI. Build semantic HTML/CSS components and use isolated art assets separately.

**IMPORTANT DEMO HONESTY:** These generated clinic visuals are concept imagery unless the user supplies verified clinic photographs. Do not caption AI concept renderings as verified images of a real Lumora premises or real dentists. Where appropriate, label them as “Concept visuals” in demo presentations or keep claims neutral.

## 3. EXECUTION SEQUENCE — DON'T SKIP

1. Inspect existing project and assets; report what is available in the working environment.
2. Establish design tokens and a clean component hierarchy.
3. Reconstruct locked homepage above the fold and compare with the image visually.
4. Build About + Services exactly in locked style, then complete remaining coordinated homepage sections and supporting routes.
5. Add thoughtful motion and initial cinematic brand intro without sacrificing usability.
6. Implement working booking/contact workflows and a secured admin foundation.
7. Execute responsive, accessibility, cross-browser, runtime, and visual regression tests.
8. Provide a truthful completion summary: actual routes, working features, environment requirements, known limitations, and exact deployment instructions.

Do not merely output generated code in chat when you have repository access. Apply the changes to actual files, run the commands, fix errors and verify behavior.

## 4. VISUAL SPECIFICATION — HEADER / NAVIGATION

Recreate the exact white capsule navigation from the reference: broad horizontally aligned pill floating over the saturated blue hero near the top, gently rounded ends/corners, crisp navy type, ample horizontal breathing room, subtle shadow rather than intense blurred glass. On desktop, arrange:

- LEFT: minimal cobalt tooth-outline logo + stacked “Lumora / Dental Clinic” wordmark.
- CENTER: Services (dropdown), Our Team, About Us, Patient Stories, Contact.
- RIGHT: minimal search button ONLY if real search will be implemented, contact/phone button ONLY if verified contact exists, and prominent solid cobalt “Book Appointment” pill with calendar icon.

Use SVG icons from a consistent icon library (e.g. lucide-react) or custom SVG. Align icon stroke weight, text baselines and touch targets. Ensure keyboard focus and sensible accessibility labels. The navigation may become compact sticky on scroll, but its style must remain consistent with the reference; do NOT add a heavy black navbar.

For mobile: a concise white rounded header, brand logo, booking CTA if it fits, and functional accessible menu trigger. Drawer must close via Escape/outside click/navigation, trap focus if modal, and avoid document horizontal overflow.

## 5. VISUAL SPECIFICATION — HERO (HIGHEST PRIORITY)

**Reference hierarchy must remain recognizable at first glance.**

### 5.1 Hero canvas
- Use full-width vivid cobalt-blue stage; primarily `#0755D9` with a VERY subtle darker blue tonal variation.
- Reference includes minimal sweeping dark- and light-blue abstract curves near the sides and lower right; recreate with deliberate CSS/SVG layers. These are SECONDARY atmospheric planes, not glowing neon rings.
- Overall hero boundary has softly rounded lower corners and merges into the white About section with a clean edge.
- No giant human portrait. No carousel in hero. No unnecessary badges.
- Maintain generous content padding on desktop, with no awkward empty voids.

### 5.2 The large wordmark
- Main hero text is `Lumora`, enormous white extra-bold clean sans, centered across nearly the entire upper hero width, behind the central porcelain tooth.
- Use strong, coherent geometry, near-white not gray, refined negative tracking, sharp text rendering, scalable font using `clamp()` and container-dependent constraints.
- The wordmark must remain legible and not accidentally clip at 1024/1280/1440/1920 viewports.
- The tooth/scaler/mirror may naturally overlap part of its lower area, exactly as visual reference shows.
- Avoid shadows or artificial 3D extrusion on the typography.

### 5.3 Central hero product sculpture
- Place the transparent tooth-and-instruments image at the center and lower part of the hero, overlapping the wordmark through precise z-index and a bounded relative positioning system.
- The central tooth should be the primary visual focal point. It should read as solid white polished porcelain, with silver instruments realistically arranged on either side.
- Keep the object crisp, intact, and fully visible: no accidental cut-off roots, dental mirror, or scaler.
- Reproduce only a restrained circular pedestal / shadow / base as seen in the reference. Avoid creating futuristic translucent glass plinths, fluorescent light strips, or bright sci-fi halos.
- Use the attached isolated artwork; CSS may add a very soft drop shadow for grounding. No re-generation unless asset is unusable.
- Prefer CSS compositing for the layered visual. If optional movement is added, use a gentle tiny float or subtle scroll translation; no constant spinning that looks gimmicky.

### 5.4 Left content
Position a concise left-aligned editorial content block in the left third of the hero below the dominant wordmark, vertically balanced against tooth and right card:

Title (line breaks allowed):
`Advanced`
`Dental Care`

Supporting paragraph:
`Comprehensive, gentle and modern dental treatments for a healthier, brighter smile.`

CTA row:
- Primary: WHITE pill, deep navy/cobalt text, `Book Appointment`, arrow icon.
- Secondary: transparent blue-background pill with a crisp white outline, `Our Services`.
- Real hover/focus states; subtle lift and shade transition, no glow.

Ensure no overlap with the main tooth on intermediate desktop/tablet widths. Line-length, vertical rhythm, and spacing should match the attached composition.

### 5.5 Right featured service card
- To the right of tooth, a small, horizontally oriented WHITE rounded card, not glass.
- Left image: cropped blue/white clinical operatory visual with rounded inner corners.
- Right text: ice-blue small `Featured Service` pill, bold navy heading `Teeth Cleaning`, two-line short description: `Keep your smile healthy and fresh with professional cleaning.`
- Bottom/right small solid-blue circle arrow control.
- Entire card/arrow opens actual `/services/teeth-cleaning` if route exists; ensure no dead button.
- Responsive: move beneath major hero content on smaller screens; do not float it over important text.

### 5.6 Trust / feature ribbon overlapping hero end
A horizontally centered wide WHITE pill/soft rounded rectangle that sits across the transition between blue hero and white About section, exactly as in reference. It contains FOUR equally spaced cells with pale ice-blue icon squares and navy labels:

1. `Expert Dental Team` / `Experienced & caring`
2. `Modern Technology` / `Advanced & safe` — only use specific safety claims if verified; otherwise use `Carefully considered tools`.
3. `Patient Focused` / `Comfort & trust`
4. `Easy Scheduling` / `Book in minutes` — only if booking flow supports this.

Use delicate vertical separators, consistent icon sizes, high contrast, slight soft shadow. No glass blur, huge bouncing icons or overfilled design. Mobile converts elegantly to a 2x2 mini grid; content must fit without squashing.

## 6. VISUAL SPECIFICATION — ABOUT SECTION (LOCKED)

Build the next section on a very clean nearly pure-white background. Desktop two-column asymmetric layout with an image about 43–47% of content area on LEFT and content on RIGHT.

LEFT:
- Premium photo of blue-and-white dental operatory from attached assets.
- Rounded ~24–30 px (scale appropriately) image edges.
- High-quality `object-fit: cover`, focus the blue treatment chair/monitor/equipment.
- The image should fill its frame; avoid aggressive shadow, image mosaics or decorative frames that were not in reference.

RIGHT:
- Tiny blue `About Us` label/pill.
- Main heading in bold navy sans across two/three lines:
  `A Modern Dental Clinic for the`
  `Whole Family.`
- Emphasize `Whole Family.` in cobalt blue.
- Support copy based on approved screenshot:
  `Lumora Dental Clinic is dedicated to providing personalized, high-quality dental treatments in a comfortable and welcoming environment. With thoughtful technology and an attentive team, we aim to make dental care simple and stress-free.`
  Treat this as conceptual copy pending actual clinic verification; do not fabricate credentials.
- Compact row of THREE informational items with small rounded pale-blue icons and separators:
  `Gentle & Comfortable Care`, `Comprehensive Dental Services`, `For All Age Groups` (last claim only if actually provided; edit if business details differ).
- Solid blue pill button `Learn More About Us` with arrow, linking to `/about`.

Align all content on a common grid, keep a premium amount of white space and no extraneous random floating cards. On phones, show image first then copy, with visible CTA and no horizontal scroll.

## 7. VISUAL SPECIFICATION — SERVICES SECTION (LOCKED)

- Soft cool ice-blue `#EAF2FC` or slightly related tint background.
- Top boundary has a subtly flowing white-to-ice-blue wave, as in approved screenshot; do not introduce huge glowing waves.
- Centered small blue uppercase eyebrow `OUR SERVICES`, with fine horizontal rule on each side.
- Centered heading `Complete Dental Care in One Place.`; navy main phrase and cobalt-accented `One Place.` (can be italicized only if reference supports it; modern clean sans remains primary).
- Small clear subtitle: `From routine checkups to advanced treatments, we've got your smile covered.` Adjust promises to verified offerings.
- Four equal, compact WHITE rounded service cards in one desktop row, moderate soft shadows, consistent padding, slight hover elevation, full keyboard accessibility.
- Each contains isolated 3D asset on LEFT, text center, small WHITE/blue arrow action on RIGHT:
  1. Teeth Cleaning — `Remove plaque & keep your smile fresh.` — cleaning icon.
  2. Cavity Treatment — `Restore & protect your natural teeth.` — shield tooth icon.
  3. Dental Implants — `Explore natural-looking replacement options.` — implant icon; avoid clinical guarantees.
  4. Orthodontics — `Explore options to straighten your teeth.` — tooth + braces icon.
- Use consistent image visual weight and never stretch icons or over-brighten them.
- Tablet 2x2. Mobile 2 columns if cards remain readable, otherwise 1 column at narrow widths. Keep CTA hit targets generous.

## 8. THE REST OF THE WEBSITE — SAME DESIGN LANGUAGE, NO CREATIVE REDESIGN

The attached approved screenshot fully defines the HERO, ABOUT, and FIRST SERVICES treatment. Extend the visual system to additional user-oriented sections, but make them stylistically subordinate and coherent. Suggested homepage order after those locked sections:

1. `Why Lumora` / care philosophy: concise centered headline, 3 icon-led value points, no fake claims.
2. `Discover Our Treatments`: a carefully spaced detailed treatment row/grid pointing to individual service pages. Reuse existing four genuine services unless more are confirmed.
3. `A Comfortable Dental Experience`: wide editorial clinic image, minimal text and subtle reveal motion; generated clinic images must be treated as concept art, not proof of actual premises.
4. `Meet the Team`: clean portrait cards ONLY if verified staff names/photos supplied; otherwise do NOT invent dentists, portraits, degrees, practice years, or team members. Instead show a tasteful nondeceptive “Meet our team” invitation / placeholder in demo mode.
5. `Your Visit, Made Simple`: three or four small numbered steps: Choose a service -> Request a time -> Receive confirmation -> Visit. Distinguish requested from confirmed bookings.
6. `Patient Stories`: display genuine, permissioned reviews only when available. In demo mode use clearly marked illustrative placeholder UI or omit, NEVER fabricate names/stars/testimonials.
7. `Questions, Answered`: accessible FAQ accordion, centered editorial heading, thin borders, simple rotating plus/minus. Content about appointments, hygiene, consultation prep, and clinic policies must be reviewed for actual details.
8. `Ready When You Are`: strong cobalt booking CTA section with dark navy/white contrasts and a real booking action.
9. Premium minimal footer with Lumora brand, site navigation, legal links, and verified clinic information only.

Keep overall visual rhythm: dominant cobalt hero -> white About -> ice-blue services -> mostly white/light sections -> blue CTA -> restrained footer. Do not create a noisy endless marketing landing page. Every section should have a meaningful patient-centered purpose.

## 9. SITE MAP, ROUTES, AND FUNCTIONAL INFORMATION ARCHITECTURE

Implement as appropriate to available data and existing repo:
- `/` — polished approved homepage.
- `/about` — care philosophy, authentic clinic information, image gallery where available, overview CTA.
- `/services` — accessible catalog, category/treatment summaries.
- `/services/[slug]` — one page per verified available service, with what-it-is / general process / what to expect / FAQs / book CTA. Keep medical copy educational, not diagnostic.
- `/team` — only real supplied team profiles, otherwise honestly marked demo state or empty-state invitation.
- `/patient-stories` — only verified consented testimonials, otherwise sensible empty state.
- `/book` — appointment request/booking journey.
- `/contact` — contact form, address/map only when real address supplied, verified phone/email if provided.
- `/privacy` and `/terms` — clearly marked draft policies pending legal review; no fabricated compliance claims.
- Custom `not-found` and informative error/loading states.

Navigation, footer, service cards and CTA paths must work across these pages. Build breadcrumbs where useful, not excessive. Use reusable page shells and consistent section typography.

## 10. BOOKING UX — REAL END-TO-END BEHAVIOR

Create an accessible, quick, mobile-friendly public appointment request journey with:

- Step 1: choose service (or general consultation).
- Step 2: choose date / available slot only if real provider-managed availability data exists.
- Step 3: patient contact fields: full name, phone, email (if required), optional short non-sensitive note, consent checkbox.
- Step 4: submission with loading feedback and server validation, then a clear status screen.
- Honest status wording:
  - If request submitted but staff confirmation pending: **“Appointment request received — not yet confirmed.”**
  - Show **“Confirmed”** only after an actual successful reservation/approved slot transaction.
- Allow patients to edit/resubmit after validation failure; never silently drop form data.
- Do not imply that a calendar slot is guaranteed based solely on a front-end mock calendar.
- If database credentials or notifications are not configured: provide a visible DEMO state, or disable live submission with an explanatory notice; do NOT show fake “successful booking”.

For configured production mode:
- Persist appointment data securely in server-side database.
- Maintain status states `requested`, `confirmed`, `cancelled`, `completed`, with timestamps.
- Validate submitted date/time against clinic timezone/configuration and operating hours.
- Prevent slot conflicts with transactional/unique constraints, not just frontend state.
- Design for optional confirmation email through configured provider; if not configured, don't claim email sent.
- Optional clinic-controlled cancellation/rescheduling flow; tokenized patient links if supported, never exposed arbitrary record IDs.
- Build meaningful empty, no-availability, loading and error UI in the same design language.
- Do not collect diagnosis, full medical history or other unnecessary sensitive medical details in this initial booking MVP.

## 11. ADMIN DASHBOARD — FUNCTIONAL, NOT VISUAL-ONLY

Provide `/admin` behind proper authentication and server-side authorization. Admin UI may be more utilitarian but should share Lumora blue/navy/white tokens. Implement:

- Secure sign-in with configured authentication system.
- Role-based access such as admin/receptionist; only add doctor roles when there is a genuine requirement.
- Overview metrics derived from actual records (never hardcoded fake patient counts).
- View/search/filter appointment requests by date, service, status.
- Confirm, cancel, reschedule and mark complete with validation and a clear audit trail.
- Configure available dates, hours, slot capacity and blocked periods.
- Manage service title, description, enabled/disabled state and display order.
- Manage homepage/footer clinic contact settings.
- Contact inbox or enquiry view if backend supports it.
- Safe logout and reasonable session handling.
- Avoid overengineering complete electronic medical records, prescriptions, diagnosis or billing at this stage.

Security requirements: no public write to admin data, no exposed service-role key in browser, strict schema validation, least privilege, proper Row Level Security where applicable, server-side access checks, protected mutations, sensible rate limits and spam protection for public forms. Use environment variables and include `.env.example` with names but NO secret values.

## 12. CONTACT AND COMMUNICATION

- Build real functional contact form backed by configured persistence or server-side delivery.
- Include full name, email/phone where appropriate, subject/service selection, message, and consent text.
- Show actual submission status and failures. Validate server-side and client-side.
- No invented phone number, address, clinic hours, map pin, location, real patient statistics, ratings, awards, accreditations or staff names.
- Optional WhatsApp CTA only when the owner supplies the official number; open correct wa.me link with prefilled non-sensitive message.
- Optional automated reminders only through configured approved providers and with consent.
- Store and display all unknown operational information in a well-documented config module (unset by default), not scattered hardcoded placeholders.

## 13. TECHNOLOGY, STRUCTURE, COMPONENTS

Inspect repo package files BEFORE deciding dependencies. If empty repo, prefer a modern React/Next.js + TypeScript + App Router implementation, Tailwind or modular CSS, Lucide SVG icons, a form library plus schema validation, and a backend such as Supabase/Postgres if credentials/config allow. Avoid gratuitous complexity.

Suggested organization (adapt to existing project conventions):

```
src/
  app/
    page.tsx
    about/page.tsx
    services/page.tsx
    services/[slug]/page.tsx
    team/page.tsx
    patient-stories/page.tsx
    book/page.tsx
    contact/page.tsx
    admin/...
    privacy/page.tsx
    terms/page.tsx
    layout.tsx
    globals.css
  components/
    layout/Header.tsx
    layout/MobileNav.tsx
    layout/Footer.tsx
    home/Hero.tsx
    home/FeaturedServiceCard.tsx
    home/TrustRibbon.tsx
    home/AboutSection.tsx
    home/ServicesSection.tsx
    home/VisitSteps.tsx
    home/FaqSection.tsx
    ui/Button.tsx
    ui/Container.tsx
    ui/SectionHeading.tsx
    booking/BookingWizard.tsx
    booking/AppointmentForm.tsx
    admin/...
  data/services.ts
  lib/config.ts
  lib/validation.ts
  lib/appointments.ts
  styles/tokens.css
public/assets/lumora/...
```

Maintain clear separation: static marketing copy, images, site configuration, app state, API/server code, privileged admin operations, persistence, and motion behavior. Use sensible naming, small components, shared tokens, no unnecessary page-specific duplicated card code.

## 14. DESIGN TOKENS AND VISUAL ENGINEERING

Create reusable CSS variables for:

```
--brand-blue: #0755D9;
--brand-navy: #081D49;
--surface-white: #FFFFFF;
--surface-ice: #EAF2FC;
--radius-pill: 999px;
--radius-card: clamp(16px, 2vw, 28px);
--shadow-soft: 0 12px 32px rgba(8, 29, 73, 0.08);
```

Add coherent spacing tokens (4/8-based), container widths, text scale, line heights, borders, muted text, focus ring, and hover timing. Use responsive `clamp()` sizing for giant wordmark. Target design-stage desktop widths around 1122/1280/1440/1920 and verify at 1024, tablet 768, mobile 430/390/375/320. The reference screenshot is concept art, not an exact CSS pixel measurement; preserve proportions and composition, not distorted pixels.

Contrast and readability take priority over visual effects. The 3D object may be glossy because it is porcelain; the PAGE surfaces should mostly be matte and solid. Use just one tiny family of gentle shadows and avoid 15 competing rounded radii. Keep icons and button heights visually consistent.

## 15. MOTION SYSTEM — REFINED & PURPOSEFUL

The original user vision calls for a beautifully polished introduction plus rich yet smooth scrolling. Preserve the approved design while implementing motion as an enhancement, not a barrier.

### Initial cinematic introduction
- On a first visit only, optionally show a branded approximately 5–7-second sequence on capable devices:
  1. solid cobalt screen;
  2. a tasteful thin white smile curve traces briefly;
  3. the porcelain tooth / instruments appear or rise subtly;
  4. `Lumora` wordmark resolves;
  5. the intro seamlessly reveals the REAL homepage hero.
- Make `Skip intro` available immediately and keyboard-accessible.
- Repeat visits within a session should bypass or shorten the intro.
- Content should load independently; the intro must not block an urgent contact/booking action unnecessarily.
- Respect `prefers-reduced-motion`: skip the cinematic and show the page immediately.
- Never use a long spinner or fake loading progress as a substitute.

### On-page motion
- Hero headline: small controlled fade/translate reveal.
- Tooth asset: very gentle entrance and optional slow microscopic floating movement, with no large lateral movement or perpetual spinning.
- Featured service card: restrained appearance and focus/hover feedback.
- Trust ribbon: subtle stagger as it enters view, preferably once.
- About image and text: small fade + translate on intersection, never a giant distracting scroll reveal.
- Service cards: gentle hover raise, soft shadow change and moving arrow by a few pixels.
- Scroll: natural browser behavior first. Avoid forced smooth-scroll libraries unless objectively beneficial; test trackpad/wheel/touch behavior.
- Animations must not cause unexpected layout shift or prevent content interaction.
- Use CSS transforms/opacity or a focused animation library; avoid extra runtime for trivial effects.

## 16. RESPONSIVENESS — MOBILE IS A FIRST-CLASS DESIGN

Desktop recreation must NOT simply shrink to mobile. Implement a coherent mobile arrangement while keeping the identity instantly recognizable:

- White navigation capsule across the top with logo and easy-access menu, and optionally an icon/button for booking.
- Large `Lumora` in white across blue hero without clipping; scale typography fluidly rather than break the word unpredictably.
- Central porcelain tooth clearly visible and dominant, with meaningful safe space around the instruments.
- Left intro content moves into centered or carefully left-aligned block when needed, readable white text.
- Hero CTAs stack/wrap neatly; each at least accessible touch size.
- Featured Teeth Cleaning card moves below the central tooth / intro block, remaining compact and readable; no overlapping the main wordmark.
- Trust ribbon becomes 2x2 in a white panel with consistent padding.
- About photo full width, content below, clear typography and CTA.
- Services become 2x2 or single column according to viewport and text size.
- No horizontal overflow, impossible clipping, microscopic text, inaccessible icon controls, or huge empty vertical gaps.

Tablet should use a thoughtfully balanced intermediate composition, NOT fragile desktop absolutes. Consider container queries, CSS Grid, responsive flexbox and `minmax()`. Build and review screenshot comparisons at all specified widths.

## 17. SEO, AEO, ACCESSIBILITY, AND MEDICAL CONTENT INTEGRITY

- Semantic HTML5 landmarks, exactly one primary H1 per route (giant visual wordmark can be decorative/visually prominent without hijacking heading hierarchy), logical H2/H3 hierarchy.
- Accurate page metadata, descriptions, canonical URLs when a real domain is provided, OpenGraph image, sitemap and robots rules.
- Structured data for `Dentist` / relevant business schema ONLY using confirmed clinic address, contact, services and hours. Do not invent fake local details.
- Clean, factual services FAQs that can be understood by patients; avoid definitive individualized medical advice, guaranteed results, unsupported pain-free language, or invented credentials.
- WCAG 2.2 AA as accessibility target: keyboard access, visible focus, accessible names, form error links, color contrast, appropriate tap targets, no autoplay flashing, alt text for meaningful images, decorative images hidden from assistive technology.
- Core Web Vitals performance targets on supported devices: LCP <=2.5s, INP <=200ms, CLS <=0.1 as optimization goals; verify rather than claim.
- Use lazy loading below fold; prioritize hero visual intelligently; avoid loading six huge PNGs at full resolution immediately.
- Do not use false “award-winning clinic”, “X happy patients”, “5 stars”, “licensed specialists” or unverified safety/medical claims.

## 18. QUALITY CHECKS / ACCEPTANCE CRITERIA

### A. Locked visual fidelity
- [ ] Brand is **Lumora Dental Clinic** everywhere.
- [ ] White capsule navbar inside cobalt-blue hero.
- [ ] Oversized white `Lumora` masthead on the hero with faithful size/position.
- [ ] Centered white 3D molar with scaler at left, mirror at right.
- [ ] Left `Advanced Dental Care` headline, copy, and 2 CTAs.
- [ ] Right compact `Featured Service / Teeth Cleaning` card.
- [ ] White four-cell trust band straddling blue/white sections.
- [ ] About section: clinic photo left, copy/features/blue CTA right.
- [ ] Ice-blue Services section with four 3D icon cards.
- [ ] No lime, green, black agency UI, huge shiny glass orb, extra neon, or replacement hero.

### B. Behavior
- [ ] Every CTA and navigation item has a meaningful working destination.
- [ ] Services cards navigate to corresponding detail routes.
- [ ] Booking requests validate and persist when backend configured.
- [ ] No false confirmation or fake notification when integration unavailable.
- [ ] Contact form reports genuine success/error.
- [ ] Admin pages are secured and not publicly writable.
- [ ] Mobile menu/accordion/forms are fully keyboard-usable.

### C. Engineering
- [ ] Typecheck/build/lint/test run and failures fixed.
- [ ] No missing images, broken imports, hydration errors or layout overflow.
- [ ] Mobile at 320/375/390/430, tablet at 768/1024, desktop at 1280/1440/1920 visually reviewed.
- [ ] Reduced-motion behavior and image performance verified.
- [ ] Server keys never exposed in frontend code.
- [ ] Demo-only content labeled honestly.
- [ ] No fictional staff, reviews, addresses or statistics added.

### D. Screenshot-based QA
Capture actual application screenshots and compare side-by-side with provided Lumora reference. Audit at least hero/nav alignment, relative tooth/wordmark scale, content block placement, featured card dimensions, white trust ribbon overlap, About proportions, and Services card spacing. Iterate to close visible gaps, particularly at the reference's aspect ratio. **Do not declare visual completion without looking at the rendered site.**

## 19. DATABASE, SETUP, DEPLOYMENT, DOCUMENTATION

Provide:
- Working source project committed/updated in the repo available to you.
- Organized assets under `public/assets/lumora` (or equivalent) and `ASSET_MANIFEST.md` mapping original uploaded images to usage.
- README with local setup, install, run, tests and production deploy.
- `.env.example` containing correctly named variables for DB/auth/email/site URL/clinic timezone and no real credentials.
- Database migrations, necessary RLS/policy/unique constraints and optional clearly DEMO-labeled seed data.
- If Supabase/other backend is not connected, finish a clear safe frontend experience and document exactly what requires connection, without pretending end-to-end booking is live.
- Vercel-ready deployment configuration where applicable, without claiming it is deployed unless you actually deploy and verify.
- Contact/clinic data config awaiting owner-provided verified facts.
- Test report listing what passed and what could not be verified.

## 20. COMPLETION RESPONSE FORMAT

At the end, explain concisely:
1. What you actually implemented, by route/feature.
2. Which attached visual assets you reused and their paths.
3. How closely the final above-the-fold matches the approved Lumora reference; identify any deviations.
4. Which forms/booking/admin functions are live vs demo/configuration-pending.
5. Commands run and passing/failing tests.
6. Exact next steps for environment variables / backend credentials / actual clinic info / deployment.

**FINAL REMINDER:** We are constructing the approved **Lumora Dental Clinic** brand experience. The original reference's design composition is LOCKED. Exactness, clear spacing, cobalt-blue and white identity, real dental imagery, restrained porcelain 3D, usability, responsive discipline and honest functional behavior are more important than inventing new visual directions. Implement this as a beautiful website, not a superficial screenshot reproduction.
