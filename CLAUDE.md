# GCSP portfolio · working notes

Static site for Diya Mandot's Grand Challenges Scholars Program final portfolio.
Plain HTML/CSS/JS, no build step, deployed by GitHub Pages from `main` (root).

- `index.html` · all content. `styles.css` · design tokens + components. `script.js` · theme, reveal, lightbox, count-up, hours meter.
- Visual system copied from Diya's main portfolio (`~/Portfolio`, diya-mandot.vercel.app): tan frame, Inter + Cormorant Garamond + Newsreader, accent `#9A5F59`. Keep it consistent with that site.
- Bump `?v=` on styles.css and script.js in index.html after editing them.

## Content rules
- Never invent facts, numbers, hours, courses, awards or quotes. Sources so far: Diya's brief, her resume, her honors thesis (Desktop/Mandot_Diya_EcoStylist_Honors_Thesis), the Eco Stylist poster + Beta deck + user study, and the old portfolio.
- No TODO marks on the page (Diya, Dec 2026). If a fact is missing, leave that item off rather than flag it.
- Photos use fixed filenames in `images/` (see `images/README.md`; keep it current). Each photo sits in `.ph-wrap` with a `.ph` placeholder label; `onerror` hides a missing image so the placeholder shows.
- Service hours: the `#hoursMeter` block is commented out in the Service section until Diya gives the total; restore it with `data-hours="NN"`.
- Each mindset section: `.mtag` label, h2, `.connect` line, `.mosaic`, `.receipts`, `details.reflect` (1–2 paragraphs; the rubric grades it).

## Rubric (25 pts, 18 to pass)
Introduction · Completeness (1–2 reflection paragraphs × 5 mindsets) · Evidence (≥1 per mindset) · Consistent theme (all 5 tie to the challenge) · Closing (summary + multiple future plans).
