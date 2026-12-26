# 马东林纪念史料馆 · Ma Donglin Historical Archive

A bilingual (Chinese / English) static archival website built with **Astro 5 + Markdown Content Collections**, configured for **`https://madonglin.syson.top`**.

Currently, all historical material sections contain **structural placeholders only** so verified primary sources can be added later. Every sentence displayed on the website includes an inline origin tag (`〔来源：……〕` / `[Origin: ...]`).

---

## Quick Start

```bash
npm install
npm run dev      # Start local dev server (http://localhost:4321)
npm run check    # Run Astro & TypeScript checks
npm run build    # Build static site to ./dist
npm run preview  # Preview the production build locally
```

---

## Project Structure

```text
public/
  CNAME                         # Custom domain (madonglin.syson.top)
  favicon.svg                   # Seal-style site icon
  images/
    ma-donglin-portrait-color.jpg   # Temporary colorized portrait (homepage hero)
    ma-donglin-original.jpg         # Temporary original B&W photo (toggleable on homepage)
    materials/                      # Store future scanned documents & historical photos here
  docs/                             # Store downloadable PDFs or transcriptions here

src/
  content.config.ts             # Astro 5 Markdown collection schema (requires summaryOrigin)
  content/materials/
    zh/*.md                     # Chinese entries (default routes: /, /archive/*)
    en/*.md                     # English entries (/en/, /en/archive/*)
  data/timeline.ts              # Bilingual timeline placeholder framework
  i18n/ui.ts                    # CitedText type, categories, UI text, and locale routing helpers
  styles/global.css             # Warm rice-paper editorial styling & .origin-tag citations
  layouts/BaseLayout.astro      # Header, bilingual switcher, footer, lightbox
  components/                   # Shared views + OriginTag.astro
  pages/                        # Chinese routes & /en/ English routes
```

---

## Replacing the Portrait

The homepage currently displays a temporary publicly circulated monochrome portrait (sourced from a 2021-07-10 Sohu article) and its digital colorization. To replace it later with verified archival or family prints, overwrite:

- `public/images/ma-donglin-portrait-color.jpg` — shown by default on the homepage
- `public/images/ma-donglin-original.jpg` — shown when a visitor clicks **原始黑白 / Original B&W**

Then update `PORTRAIT_SOURCE_URL` and the portrait caption origins in `src/i18n/ui.ts`.

---

## Adding New Historical Materials

No code changes are needed to add new archive entries.

1. Place any image scans inside `public/images/materials/` (e.g., `scan-01.jpg`).
   Place PDFs inside `public/docs/` if you want to link downloads from Markdown.
2. Create a paired Markdown file in both:
   - `src/content/materials/zh/<slugKey>.md`
   - `src/content/materials/en/<slugKey>.md`
3. Use the **same `slugKey`** in both files so the language switcher maps between them cleanly.
4. **Mandatory per-sentence origin rule**: attach an inline `<cite class="origin-tag">` tag to every sentence in the Markdown body.

### Markdown Frontmatter Template

```markdown
---
title: 文献标题 / Document Title
subtitle: 可选副标题 / Optional subtitle
locale: zh                         # "zh" or "en"
slugKey: example-primary-source    # Must match between zh/ and en/ versions
category: documents                # biography | documents | photographs | hangzhou | memoirs
date: "YYYY年M月"                   # Display date string (use quotes for numeric years)
# year: 1927                       # Optional numeric year for chronological sorting
location: 地点名称                  # Optional
materialType: 原件扫描 / 释文       # Format description
source: 档案馆藏名称与档号           # Provenance / source citation
archiveId: MDL-DOC-001             # Unique archival call number
summary: 一句话摘要，用于总目列表与搜索引擎描述。
summaryOrigin: 档案馆名称，档号，页码 # Required — shown inline after summary
image: /images/materials/scan-01.jpg         # Optional (enables zoomable viewer)
imageCaption: 图像说明与原件出处               # Optional
isPlaceholder: false               # Set false for verified primary materials
featured: false                    # Set true to highlight on the homepage
---

## 释文 / Transcription

此处录入经过核实的一手史料句子。 <cite class="origin-tag">〔来源：档案馆名称，档号，日期，页码〕</cite>
```

For English entries, use `[Origin: ...]`:

```markdown
Verified statement from a primary source. <cite class="origin-tag">[Origin: Repository, call number, date, page]</cite>
```

> **Note**: Remove or replace the `placeholder-*.md` files (which have `isPlaceholder: true`) once you start adding real historical materials.

---

## Deploying Preview to GitHub Pages (`*.github.io`)

This repository is configured as a standalone Astro site with a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Sign in with the GitHub CLI in your terminal (no API keys pasted into chat):
   ```bash
   gh auth login
   ```
2. Create a public repo named `madonglin-memorial` and push `main`:
   ```bash
   gh repo create madonglin-memorial --public --source=. --remote=origin --push
   ```
3. Enable GitHub Pages (using GitHub Actions):
   ```bash
   gh api -X POST repos/$(gh api user --jq .login)/madonglin-memorial/pages -f build_type=workflow
   ```
   *(Or in GitHub → **Settings** → **Pages** → **Build and deployment** → **Source: GitHub Actions**.)*

The workflow builds with `SITE_URL=https://<owner>.github.io` and `BASE_PATH=/<repo>`, and all internal links, assets, and Markdown scans automatically respect the subpath via `withBase()` and `src/utils/rehype-base-path.mjs`.

## Switching to Custom Domain (`madonglin.syson.top`)

When you are ready to move off the `.github.io` preview URL:

### Option A: GitHub Pages Custom Domain
1. Recreate `public/CNAME` containing `madonglin.syson.top`.
2. In `.github/workflows/deploy.yml`, change `SITE_URL` to `https://madonglin.syson.top` and `BASE_PATH` to `/`.
3. At your DNS provider for `syson.top`, create a `CNAME` record:
   - **Name / Host**: `madonglin`
   - **Target**: `<your-github-username>.github.io`
4. Push to `main`, confirm `madonglin.syson.top` in **Settings → Pages**, and enable **Enforce HTTPS**.

### Option B: Cloudflare Pages (Recommended)
1. Push this repository to GitHub/GitLab.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → connect your repo.
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Go to **Custom domains** → add `madonglin.syson.top`. Cloudflare configures DNS and HTTPS automatically if `syson.top` is managed on Cloudflare (otherwise add the CNAME record it displays).
