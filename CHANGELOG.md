# Changelog — FloppersBlop v1.1.0

Compared against `FloppersBlop-v1.0.0`, release `v1.1.0` rebuilds the portfolio around an Editorial Tech Workshop design system, introduces dedicated project-themed pages with authentic screenshots/logos, upgrades print/PDF CV output, adds 1200×630 Rich Presence social embed cards, and finalizes SEO & mobile responsiveness.

## Visual Identity, Unslop & Layout Restructure
- Replaced the legacy Brutalism/Maximalism shell with clean `Space Grotesk` + `Inter` + `Space Mono` typography, native pointer, hairline borders, sticky full-height bottom footer (`display: flex; min-block-size: 100dvh`), and persisted Light/Dark toggle (`fb.theme`).
- Eliminated stretched blank gaps in `.gallery-grid` (`align-items: start` + uniform `16:9` aspect framing) and fixed compact brand containers across all 20 pages so circular (`border-radius: 50%`, `46×46` navbar badge), square, and wide wordmark logos keep their authentic shapes.
- Replaced generated project illustrations with authentic scraped media and official icons:
  - Live browser captures of Folix (`assets/real/folix-live-app.png`, `folix-word-studio-live.png`) and GitHub branding (`folix-icon-512.png`, `folix-branding.png`).
  - Live Modrinth capture (`obc-modrinth-page.png`) and official Modrinth CDN header (`obc-banner-1.png`) for OptiBoostCraft.
  - Official YouTube channel banner (`gc-banner.jpg`), circular avatar (`gc-avatar.jpg`), and published episode thumbnails (`gc-video-1.jpg`, `3.jpg`, `4.jpg`, `5.jpg`) for Growing Channel.
  - Authentic `img2.png` emblem showcase for archived RTX Textures.
- Pruned unused CSS classes, adopted logical CSS properties, `@container`-responsive `table.kv` specification rows, horizontal keyboard-scrollable table wrappers, and `44px` minimum touch targets under `@media (pointer: coarse)`.

## Dedicated Project Pages & Formal CV PDF Export
- Built four standalone themed project pages with custom Light and Dark palettes (`body[data-project="..."]`):
  - `folix.html` (Signal Orange / Obsidian Document Studio)
  - `optiboostcraft.html` (Modrinth Emerald & Golden Amber + searchable 30-mod catalog)
  - `rtx-textures.html` (RTX Lime & Graphite archive notice + creator attribution)
  - `growing-channel.html` (YouTube Studio Crimson + linked published episodes)
- Rebuilt `cv.html` with a formal **A4 Print / Save as PDF** stylesheet (`@media print`) while preserving complete v1.0.0 academic, standardized-test, robotics, and industrial PLC/HMI internship accuracy.
- Fixed `[hidden="until-found"]` inactive tab overlays blocking hero/spotlight clicks, guarded `$`/`$$` selectors in `app.js` against empty selectors, added offline `file://` clipboard copy fallback, and wired hash deep-linking for tabs and legal accordions.

## Social Rich Presence, Favicons & Technical SEO
- Generated transparent circular tab favicons (`assets/favicon-32.png`, `assets/favicon.png`, `assets/apple-touch-icon.png`) from `logo.png`, plus project-specific tab icons for Folix, OptiBoostCraft, and Growing Channel.
- Added 5 custom `1200×630` Open Graph & Twitter preview cards (`assets/og/og-floppersblop.png`, `og-folix.png`, `og-optiboostcraft.png`, `og-rtx-textures.png`, `og-growing-channel.png`) with complete Open Graph + `summary_large_image` Twitter metadata and `theme-color` embed accents across all 20 HTML pages.
- Added technical SEO & publish files: `guides.html`, `minecraft-fps-guide.html`, `client-side-pdf-privacy.html`, `updates.html`, `404.html` (`noindex`), `robots.txt`, `sitemap.xml` (19 canonical URLs), `llms.txt`, `site.webmanifest`, `.gitignore`, `.nojekyll`, `README.md`, `RELEASE_NOTES.md`, and `LAUNCH_KIT.md`.
