# FloppersBlop Launch & Publishing Kit

Practical checklist and copy-paste social media kit for publishing **FloppersBlop v1.1.0** cleanly on GitHub Pages, Google Search, Discord, LinkedIn, X, and YouTube.

---

## 1. Pre-Publish & Deployment Checklist

1. **Push files to GitHub (`Yash29xd/floppersblop`):**
   ```bash
   git add -A
   git commit -m "Release v1.1.0: dedicated project pages, real media, rich OG cards & SEO"
   git push origin main
   ```
2. **Verify GitHub Pages Settings:**
   - Open **Repository → Settings → Pages**.
   - **Source:** `Deploy from a branch` → Branch: `main` → Folder: `/ (root)` → **Save**.
   - Ensure `.nojekyll` is present in the root (prevents Jekyll from hiding folders or slowing builds).
3. **Create GitHub Release `v1.1.0`:**
   - Open **Releases → Draft a new release → Tag `v1.1.0`**.
   - Title: `FloppersBlop v1.1.0 — Dedicated Project Microsites, Real Media & SEO`
   - Paste the contents of [`RELEASE_NOTES.md`](RELEASE_NOTES.md) into the release description.
4. **Configure GitHub Repository "About" Box (Top-Right Gear Icon):**
   - **Description:** `Ideas that flop, get fixed, and ship — Yash Arya's privacy-first web apps (Folix), Fabric modpacks (OptiBoostCraft), technical guides & CV.`
   - **Website:** `https://yash29xd.github.io/floppersblop/`
   - **Topics:** `portfolio`, `github-pages`, `vanilla-javascript`, `static-site`, `css`, `accessibility`, `seo`, `minecraft`, `modpack`, `pdf-viewer`
5. **Submit to Google Search Console (once live):**
   - Add property `https://yash29xd.github.io/floppersblop/` (HTML tag / URL prefix).
   - Under **Sitemaps**, submit `https://yash29xd.github.io/floppersblop/sitemap.xml` (covers 19 indexable pages).
6. **Verify Rich Social Unfurls (once live):**
   - Paste `https://yash29xd.github.io/floppersblop/` and `https://yash29xd.github.io/floppersblop/folix.html` into a private Discord channel and [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to confirm the `1200×630` preview card, description, and accent bar render cleanly.

---

## 2. Social Media Presence Templates

### LinkedIn Launch Post
> Shipped **FloppersBlop v1.1.0** — a full rebuild of my personal workshop site and project hub with zero frameworks and zero build steps.
>
> Instead of burying work across scattered links, every flagship project now has its own dedicated page, real documentation, and known limits:
> - **Folix** — 100% browser-local PDF viewer, Word Studio composer, WASM OCR & permanent redaction ([yash29xd.github.io/folix-modern/](https://yash29xd.github.io/folix-modern/))
> - **OptiBoostCraft** — 30 curated Fabric performance mods (~6.4K Modrinth downloads)
> - **Technical Guides & Printable A4 CV** — Fabric FPS optimization breakdown, browser PDF security notes, and a clean print-to-PDF resume
>
> Built with semantic HTML5, modern CSS (`@container`, Light/Dark + per-project themes, `100dvh` sticky layout), and vanilla JS.
>
> Explore it live: https://yash29xd.github.io/floppersblop/
> Source & release notes: https://github.com/Yash29xd/floppersblop

### X / Twitter Short Announcement
> Rebuilt FloppersBlop from scratch in plain HTML, CSS & JS — zero frameworks, zero tracking.
>
> Dedicated themed pages for Folix (local browser PDF studio), OptiBoostCraft (30 Fabric perf mods), technical guides, and an A4 print-ready CV.
>
> Live: https://yash29xd.github.io/floppersblop/

### Discord Server (`discord.gg/QXB922G5W5`) Announcement
> **FloppersBlop Site v1.1.0 is live**
> - Dedicated pages for **OptiBoostCraft**, **Folix PDF Studio**, **RTX Textures Archive**, and **Growing Channel**
> - Searchable list of all 30 mods inside OptiBoostCraft + Fabric FPS Optimization Guide
> - Updated dark/light themes, real project screenshots & episode links
>
> Check it out: https://yash29xd.github.io/floppersblop/

### Bio / Profile Link Snippets (Instagram · YouTube · GitHub · Modrinth)
- **Short Bio (Instagram / X / YouTube About):**
  `Yash Arya (@yash29xd) · Building FloppersBlop: Folix browser PDF suite, OptiBoostCraft (Fabric), & tech notes · New Delhi`
- **GitHub Profile (`@Yash29xd`) Bio:**
  `Builder behind FloppersBlop & Folix — privacy-first client-side web apps, Minecraft Fabric optimization, and embedded/PLC software.`
- **YouTube Video Description Block (`@GrowingChannel`):**
  ```text
  OptiBoostCraft Modpack (Fabric): https://modrinth.com/modpack/optiboostcraft
  All Projects & Guides (FloppersBlop): https://yash29xd.github.io/floppersblop/
  Folix Client-Side PDF Studio: https://yash29xd.github.io/folix-modern/
  Discord Community: https://discord.gg/QXB922G5W5
  ```
