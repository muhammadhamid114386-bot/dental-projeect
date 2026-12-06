# Lumora supplied assets

The locked reference is `source-assets/homepage-reference.png`, copied from **Lumora Dental Clinic Homepage.png**. It is used only for visual comparison, never as a webpage background. The entire supplied brief is preserved at `source-assets/LUMORA_DENTAL_CODEX_MASTER_PROMPT.md`.

No Lumora ZIP was available in Downloads. All supplied individual files were inspected and copied without changing their originals. Unrelated ZIPs were left untouched.

| Supplied filename suffix | Preserved original | Web derivative | Use |
| --- | --- | --- | --- |
| `08_54_18 PM-1.png` | `source-assets/hero-tooth.png` | `public/assets/lumora/hero-tooth.webp` | Hero tooth, scaler, mirror; intro |
| `08_54_20 PM-2.png` | `source-assets/clinic-about.png` | `public/assets/lumora/clinic-about.webp` | About photo |
| `08_54_22 PM-3.png` | `source-assets/clinic-featured.png` | `public/assets/lumora/clinic-featured.webp` | Featured service, experience section |
| `08_54_24 PM-4.png` | `source-assets/teeth-cleaning.png` | `public/assets/lumora/teeth-cleaning.webp` | Cleaning card/detail |
| `08_54_26 PM-5.png` | `source-assets/cavity-treatment.png` | `public/assets/lumora/cavity-treatment.webp` | Restorative card/detail |
| `08_54_28 PM-6.png` | `source-assets/dental-implants.png` | `public/assets/lumora/dental-implants.webp` | Implant card/detail |
| `08_54_29 PM-7.png` | `source-assets/orthodontics.png` | `public/assets/lumora/orthodontics.webp` | Orthodontics card/detail |

Full original names begin with `ChatGPT Image Dec 5, 2026, `. All five isolated tooth images have alpha transparency. The two clinic scenes are opaque, 1448 × 1086. The reference is 1122 × 1402. Isolated artwork is 1254 × 1254.

`npm run assets` uses Sharp at development time to preserve alpha, trim excess transparent padding from service artwork, resize, and encode WebP. Detailed dimensions and byte counts are in `docs/asset-audit.json`. The static export serves these pre-optimized WebP files directly; `next/image` renders the image elements without a runtime image API. Original PNGs remain the lossless fallback/source files.

The scenes are concept renderings. A footer note and the relevant content distinguish them from verified premises. The tooth outline is a small custom SVG brand mark, and interface icons are Lucide. Text, layouts, curves and the pedestal are actual HTML/CSS/SVG components.

## Additional concept image

`public/assets/lumora/team-editorial.webp` was created with the built-in image generation tool and encoded as a 1200 × 800 WebP for the Our Team page. Its caption identifies it as an illustrative demo portrait.

Generation prompt

> Use case photorealistic-natural. Create one landscape editorial photograph for Lumora Dental Clinic's Our Team demo page: three fictional dental care professionals together in a bright contemporary dental practice, shown waist-up in relaxed natural conversation, one glancing toward the camera gently. A woman dentist in a white clinic coat and deep navy scrubs, a man in muted cobalt scrubs, and a woman in clean soft-blue scrubs. Contemporary practice aesthetic with frosted glass, subtle blue details, white walls, and broad daylight. Authentic expressions, natural skin texture and proportions, polished photography with subtle depth of field, comfortable atmosphere. Distinct silhouettes and balanced spacing; all heads well inside central 85 percent of image for responsive cropping. Landscape 3:2 composition, no text, no logos, no name badges, no watermarks, no patient or dental procedure.
