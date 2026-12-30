# Trade Forex with Solomon

Pure HTML5, CSS3, and Vanilla JavaScript website for **Trade Forex with Solomon** (Gold / `XAUUSDm` trading specialization).

## File Structure

- `index.html` — Semantic HTML5 markup with SEO, OpenGraph, Twitter Cards, and JSON-LD structured data.
- `style.css` — Pure CSS3 luxury black (`#080B12`), dark navy (`#101B30`), and gold (`#D4AF37` / `#F5C542`) design system. Zero Tailwind or CSS frameworks.
- `script.js` — Pure Vanilla JavaScript for responsive navigation, scroll-spy, SVG 70/30 donut animations, hypothetical profit-split calculator, accessible FAQ accordion, back-to-top button, and honest WhatsApp message form builder.
- `public/assets/` — Brand logo, cropped portraits of Solomon, gold bullion artwork, and favicon.

## Replacing Solomon's Photograph

Replace the following files inside `public/assets/` keeping the same filenames:

- `solomon-stage.png` — Hero wide portrait (recommended: `1080 × 560` landscape)
- `solomon-portrait.png` — About Us portrait (recommended: `600 × 555` square/portrait)

## Replacing the Business Logo

Replace:

- `favicon-emblem.png` — Small header emblem & browser favicon (`128 × 128`)
- `solomon-wordmark.png` — Footer wide logo mark
- `solomon-logo-full.png` — Full logo used for social share preview (`og:image`)

## Deploying to GitHub Pages (Static Hosting)

1. Place `index.html`, `style.css`, `script.js`, and the contents of `public/assets/` (as `./assets/`) into your GitHub repository root.
2. Push to the `main` branch.
3. In your repository, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## Contact Form Backend Integration Point

Currently, the contact form formats the user's input into a prefilled WhatsApp URL (`https://wa.me/233540834343?text=...`) with no server storage. To connect a backend later, replace the submit handler in `script.js` with a `fetch('/api/contact', { method: 'POST', ... })` call to your chosen endpoint or email relay service.
