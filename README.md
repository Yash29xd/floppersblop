<div align="center">

<a href="https://yash29xd.github.io/floppersblop/">
  <img src="assets/og/og-floppersblop.png" alt="FloppersBlop — Ideas that flop, get fixed, and ship." width="100%">
</a>

# FloppersBlop

**Ideas that flop, get fixed, and sometimes ship.**

Independent creative technology portfolio, engineering guides, and project hub by **[Yash Arya](https://www.linkedin.com/in/yash29xd/)** (`@yash29xd`).

[![Live Site](https://img.shields.io/badge/Live-GitHub%20Pages-d95408?style=flat-square)](https://yash29xd.github.io/floppersblop/)
[![Folix App](https://img.shields.io/badge/Folix-Web%20App%20%2F%20PWA-c2410c?style=flat-square)](https://yash29xd.github.io/folix-modern/)
[![OptiBoostCraft](https://img.shields.io/badge/Modrinth-OptiBoostCraft-1bd96a?style=flat-square)](https://modrinth.com/modpack/optiboostcraft)
[![YouTube](https://img.shields.io/badge/YouTube-%40GrowingChannel-dc2626?style=flat-square)](https://www.youtube.com/@GrowingChannel)
[![Zero Dependencies](https://img.shields.io/badge/Stack-Vanilla%20HTML%20%C2%B7%20CSS%20%C2%B7%20JS-111215?style=flat-square)](#architecture--features)

[Live Site](https://yash29xd.github.io/floppersblop/) · [Projects Hub](https://yash29xd.github.io/floppersblop/projects.html) · [Portfolio & CV](https://yash29xd.github.io/floppersblop/cv.html) · [Technical Guides](https://yash29xd.github.io/floppersblop/guides.html) · [Release Notes](RELEASE_NOTES.md)

</div>

---

## Featured Projects

Every flagship project has a **dedicated themed page** featuring its own light/dark color system, verified specs, and authentic visuals:

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://yash29xd.github.io/floppersblop/folix.html">
        <img src="assets/real/folix-live-app.png" alt="Live Folix PDF workspace screenshot">
      </a>
      <br><br>
      <strong>Folix — A FloppersBlop Product</strong><br>
      <sub>Web App / PWA · v1.3 series · MIT License</sub><br><br>
      Zero-upload browser PDF viewer, Word Studio A4 composer, vector annotator, 128-bit password encryptor, Tesseract.js WASM OCR, and permanent black-box redaction.<br><br>
      <a href="https://yash29xd.github.io/floppersblop/folix.html">Project Page</a> ·
      <a href="https://yash29xd.github.io/folix-modern/">Open Live App</a> ·
      <a href="https://github.com/Yash29xd/folix-modern">Source Repo</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://yash29xd.github.io/floppersblop/optiboostcraft.html">
        <img src="assets/real/obc-modrinth-page.png" alt="Live OptiBoostCraft Modrinth project page screenshot">
      </a>
      <br><br>
      <strong>OptiBoostCraft</strong><br>
      <sub>Minecraft Fabric Modpack · ~6.4K Modrinth Downloads</sub><br><br>
      Curated bundle of 30 community-made Java performance mods (Sodium, Lithium, FerriteCore, C2ME, Iris) compatibility-tested for Java 26.1.2, 1.21.1, 1.20.6, and 1.20.4.<br><br>
      <a href="https://yash29xd.github.io/floppersblop/optiboostcraft.html">Project Page</a> ·
      <a href="https://modrinth.com/modpack/optiboostcraft">Modrinth</a> ·
      <a href="https://yash29xd.github.io/floppersblop/minecraft-fps-guide.html">FPS Guide</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://yash29xd.github.io/floppersblop/rtx-textures.html">
        <img src="assets/img2.png" alt="RTX Textures emblem">
      </a>
      <br><br>
      <strong>RTX Textures (Archived 2021 Pack)</strong><br>
      <sub>Minecraft Resource Pack Compilation · Discontinued</sub><br><br>
      Historical documentation entry and source-creator attribution record covering Java Edition 1.7.10 – 1.17.1. No downloads hosted.<br><br>
      <a href="https://yash29xd.github.io/floppersblop/rtx-textures.html">Archive Entry</a> ·
      <a href="https://yash29xd.github.io/floppersblop/copyright.html#other-people-s-work">Attribution Policy</a>
    </td>
    <td width="50%" valign="top">
      <a href="https://yash29xd.github.io/floppersblop/growing-channel.html">
        <img src="assets/real/gc-video-4.jpg" alt="Growing Channel Minecraft FPS tutorial thumbnail">
      </a>
      <br><br>
      <strong>Growing Channel</strong><br>
      <sub>YouTube · 1,270+ Subscribers · 40+ Published Videos</sub><br><br>
      Practical Minecraft performance, server hosting, shader configuration, and PC optimization walkthroughs without fake clickbait metrics.<br><br>
      <a href="https://yash29xd.github.io/floppersblop/growing-channel.html">Channel Page</a> ·
      <a href="https://www.youtube.com/@GrowingChannel">YouTube</a> ·
      <a href="https://discord.gg/QXB922G5W5">Discord</a>
    </td>
  </tr>
</table>

---

## Architecture & Features

Built as a fast, zero-dependency static web application in the **Editorial Tech Workshop** style:

- **Zero Framework & Zero Build Step:** Pure semantic HTML5, modern CSS (`@container`, logical properties, CSS variables, `100dvh` sticky footer), and vanilla ES5/ES2020 JavaScript (`app.js`, `config.js`).
- **Dual-Mode Project Theming:** Site-wide Light/Dark persistence (`fb.theme` in `localStorage`) plus dedicated light & dark palettes via `body[data-project="..."]` across Folix, OptiBoostCraft, RTX Textures, and Growing Channel.
- **Formal A4 Print / PDF CV (`cv.html`):** Dedicated `@media print` stylesheet producing a clean, recruiter-ready black-and-white A4 resume directly from the browser (`Print / Save as PDF`).
- **Rich Social Embeds (Open Graph & Twitter Cards):** Custom `1200×630` preview cards in `assets/og/` paired with `og:image:width/height`, `twitter:card="summary_large_image"`, `theme-color`, and circular transparent PNG favicons (`assets/favicon.png`, `assets/favicon-32.png`, `assets/apple-touch-icon.png`).
- **Technical SEO & Crawler Readiness:** Canonical URLs across all pages, `robots.txt`, `sitemap.xml` (19 indexable URLs), `llms.txt`, `site.webmanifest`, `404.html` (`noindex`), and structured JSON-LD (`WebSite`, `Person`, `SoftwareApplication`, `TechArticle`, `FAQPage`, `CreativeWork`).
- **Mobile & Accessibility:** Accessible ARIA tab panels (`hidden="until-found"` with `beforematch`), searchable FAQ/mod catalogs, 44px touch targets on `@media (pointer: coarse)`, and keyboard focus rings.

---

## Pages Directory

| Category | Pages |
|---|---|
| **Core & Hub** | [`index.html`](index.html) (Home), [`projects.html`](projects.html) (Projects Hub), [`about.html`](about.html) (Story & Milestones), [`cv.html`](cv.html) (Portfolio & Printable CV) |
| **Dedicated Project Pages** | [`folix.html`](folix.html), [`optiboostcraft.html`](optiboostcraft.html), [`rtx-textures.html`](rtx-textures.html), [`growing-channel.html`](growing-channel.html) |
| **Technical Guides & Releases** | [`guides.html`](guides.html), [`minecraft-fps-guide.html`](minecraft-fps-guide.html), [`client-side-pdf-privacy.html`](client-side-pdf-privacy.html), [`updates.html`](updates.html) |
| **Support & Legal** | [`services.html`](services.html), [`faq.html`](faq.html), [`contact.html`](contact.html), [`terms.html`](terms.html), [`privacy.html`](privacy.html), [`copyright.html`](copyright.html), [`disclaimer.html`](disclaimer.html), [`404.html`](404.html) |

---

## Repository Structure

```text
.
├── index.html … 404.html          20 semantic HTML pages (static, zero build step)
├── styles.css                     Design tokens, light/dark & project themes, print CV CSS
├── app.js                         Theme persistence, ARIA tabs, filters, mod search, clipboard
├── config.js                      Centralized home stats (with honest "as of" dates)
├── robots.txt                     Crawler rules pointing to sitemap.xml
├── sitemap.xml                    19 canonical URLs for search indexing
├── llms.txt                       Structured summary for AI search & indexers
├── site.webmanifest               PWA metadata and icon sizes
├── .nojekyll                      Bypass GitHub Pages Jekyll processing
├── .gitignore                     Ignore OS thumbnails, IDE metadata, and temp logs
├── assets/
│   ├── logo.png, wordmark.png     Official circular emblem & footer wordmark
│   ├── favicon.png, favicon-32.png Transparent circular tab icons + apple-touch-icon.png
│   ├── img1.png … img3.png        Project badges (OptiBoostCraft, RTX Textures, Growing Channel)
│   ├── real/                      Live Folix captures, Modrinth captures & YouTube thumbnails
│   ├── og/                        5 custom 1200×630 Open Graph / Twitter share preview cards
│   ├── icons/mc-skin.png          Creator Minecraft avatar portrait
│   ├── workshop-desk.png          About snapshot illustration
│   ├── robotics-pcb.png           CV robotics/embedded snapshot illustration
│   └── IMAGES.md                  Complete asset inventory & usage map
├── README.md                      Repository overview (this file)
├── CHANGELOG.md                   Detailed engineering changelog
├── RELEASE_NOTES.md               Ready-to-publish GitHub Release notes for v1.1.0
└── LAUNCH_KIT.md                  Deployment checklist & social media announcement templates
```

---

## Run Locally & Edit

Clone or open the folder and serve with any static HTTP server (required for relative fetch/PWA checks; pages also work cleanly locally):

```bash
python -m http.server 8000
# Visit http://localhost:8000
```

- **Update Home metrics:** Edit [`config.js`](config.js) (`n`, `d`, `x`, `label`, `asOf`, `href`).
- **Update assets:** See [`assets/IMAGES.md`](assets/IMAGES.md) for every filename and dimension.
- **Deploy to GitHub Pages:** Push files to `main` on [`github.com/Yash29xd/floppersblop`](https://github.com/Yash29xd/floppersblop), ensure **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**, and follow [`LAUNCH_KIT.md`](LAUNCH_KIT.md) for Google Search Console indexing and social preview checks.

---

## Attribution & Rights

- **Site Content & Branding:** © 2026 Yash Arya (`FloppersBlop`). See [`copyright.html`](copyright.html) for terms and permissions (`29aryash@gmail.com`).
- **Folix Software:** Separately open-sourced under the MIT License at [`Yash29xd/folix-modern`](https://github.com/Yash29xd/folix-modern); bundled libraries retain their respective licenses.
- **Minecraft Notice:** Minecraft is a trademark of Mojang Studios and Microsoft. FloppersBlop's Minecraft projects are unofficial and not affiliated with Mojang or Microsoft.
