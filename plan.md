I want to build a website to store historical materials for 马东林 
马东林是中国近代农民运动的领导人物 
The website will be used for store historical first hand material describing Ma Donglin's life and the history of Hangzhou at his time. 
Please help me build the page with a simple but classy design. the first page I want a colored photo of him and links to different history materials.

---

# Implemented Website Plan — 马东林纪念史料馆 · Ma Donglin Historical Archive

## 1. Confirmed Requirements
- **Bilingual (中文 / EN)**: Chinese as the default locale (`/`), English mounted under `/en/`, with matching `slugKey` pairs and a clean header switcher (`中文 / EN`).
- **Temporary Colored Portrait**: Sourced a clean, watermark-free historical monochrome photo of Ma Donglin online and created a restrained 1920s studio digital colorization for the homepage hero, alongside a toggle to compare with the original black-and-white print.
- **Target Domain & Hosting**: Configured for GitHub Pages (`marktjs/madonglin-memorial`, `.github/workflows/deploy.yml` with `SITE_URL=https://madonglin.syson.top`, `BASE_PATH=/`, and `public/CNAME`), with `madonglin.syson.top` routed via Cloudflare DNS `CNAME -> marktjs.github.io` (DNS-only, zero local-machine hosting).
- **Technology Stack**: **Astro 5 + Markdown Content Collections** (static build, zero database lock-in, easy long-term maintenance and backup).
- **Published Primary Sources Only (Placeholders Disabled)**: Unprovided historical narratives, dates, and third-party biographical claims are excluded, and all `isPlaceholder: true` template entries and empty series are filtered out from the live build. Only verified primary materials supplied by the user are published (`MDL-BIO-001`, Zhuo Lanfang, "Mourning Comrade Ma Donglin", Feb. 25, 1928; `MDL-DOC-001`, *Shishi Xinbao*, April 3, 1927; `MDL-DOC-002`, *Huabei Ribao*, April 12, 1929 — Ma Donglin excerpt; and `MDL-DOC-003`, *Shishi Xinbao*, April 2, 1927).
- **Mandatory Sentence-Level Origin Attribution**: Every sentence across the website visibly displays its information origin via an inline archival citation tag (`〔来源：……〕` in Chinese / `[Origin: ...]` in English).

---

## 2. Visual & Editorial Design System
- **Aesthetic**: Quiet museum monograph / archival ledger (`src/styles/global.css`).
- **Color Palette**:
  - Background paper: `#FAF7F0`
  - Subtle parchment / citation tag fill: `#F3EEE3`
  - Card & frame mount: `#FFFFFF`
  - Primary ink: `#1D1B18`
  - Secondary ink: `#5C564D`
  - Muted ink: `#8A8276`
  - Cinnabar seal accent: `#8B3427`
  - Hairline rules: `#DED7C8`, `#C9C0AF`
- **Typography**: `Noto Serif SC` (Chinese prose), `Newsreader` (English prose), `IBM Plex Mono` (archive IDs, dates, metadata, and inline `.origin-tag` citations).
- **Interactive Features**:
  - Homepage archival mat frame with **Colorized / Original B&W** portrait switcher (updates both caption text and linked origin citation).
  - Native `<dialog>` lightbox zoom viewer for inspecting portraits and future high-resolution document scans.
  - Client-side category filter tabs and search input on `/archive/` and `/en/archive/`.
  - Museum-sheet print stylesheet (`@media print`) on archival detail pages, keeping `.origin-tag` citations legible in print.
  - Cellphone/mobile browsing optimization: compact 2-row sticky header (brand + language toggle on row 1, scrollable nav on row 2), 44px touch targets, 16px iOS-safe search inputs, always-visible zoom hint on touch devices, full-screen touch lightbox with 1-tap `Zoom in / Fit screen` toggle and pinch-zoom, wrapped inline citation tags, `viewport-fit=cover` safe-area insets, and zero horizontal overflow (`overflow-x: clip`).
  - **People Index Color Coding**: Dedicated palette communicating wiki/reference availability — Archival Jade Green (`--wiki-green` / `#1f5c4e`, independent Wikipedia biography), Warm Archival Ochre (`--wiki-ochre` / `#8c5618`, credible external historical reference without Wikipedia biography), and Muted Archival Stone (`--wiki-stone` / `#6e665c`, archive mention only).
- **Favicon**: Traditional cinnabar seal SVG (`public/favicon.svg`) bearing `马`.

---

## 3. Sentence-Level Origin Attribution System
- **Component**: `src/components/OriginTag.astro` renders `<cite class="origin-tag">`:
  - Chinese: `〔来源：{origin}〕`
  - English: `[Origin: {origin}]`
  - Supports an optional `href` prop to link directly to an external or primary source URL.
- **Typed Data Contract**: `src/i18n/ui.ts` defines `export interface CitedText { text: string; origin: string; originUrl?: string; }`. All UI sentences, category descriptions, hero statements, portrait captions, timeline placeholder sentences, and footer statements use `CitedText`.
- **Content Schema Enforcement**: `src/content.config.ts` requires `summaryOrigin: z.string()` on every Markdown entry so catalog cards and detail summaries always show their source.
- **Markdown Body Convention**: Every sentence written in `src/content/materials/{zh,en}/*.md` ends with:
  - Chinese: `<cite class="origin-tag">〔来源：……〕</cite>`
  - English: `<cite class="origin-tag">[Origin: ...]</cite>`

---

## 4. Bilingual Architecture & Route Map (106 Static Pages)
Both locales share reusable view components in `src/components/` (`HomeView`, `ArchiveIndexView`, `CollectionView`, `MaterialDetailView`, `PeopleIndexView`, `PersonDetailView`, `TimelineView`, `AboutView`) wrapped by `src/layouts/BaseLayout.astro`. Placeholder records (`isPlaceholder: true`) and empty series are excluded automatically at build time:

| Page | Chinese Route (Default) | English Route |
| --- | --- | --- |
| Home (portrait + directory + people summary) | `/` | `/en/` |
| Full Archive Index (filter + search) | `/archive/` | `/en/archive/` |
| Series: Biography & Chronology | `/collections/biography/` | `/en/collections/biography/` |
| Series: Primary Documents (auto-shows populated series only) | `/collections/documents/` | `/en/collections/documents/` |
| Archive Entry Pages (4 verified primary records, paired) | `/archive/<slugKey>/` | `/en/archive/<slugKey>/` |
| People Index (color-coded directory of 42 figures) | `/people/` | `/en/people/` |
| Person Profile Pages (42 figures, paired) | `/people/<slug>/` | `/en/people/<slug>/` |
| Primary-Source Chronology | `/timeline/` | `/en/timeline/` |
| About & Editorial Policy | `/about/` | `/en/about/` |

Other series routes (`/collections/{photographs,hangzhou,memoirs}/`) are automatically re-enabled as soon as a verified `isPlaceholder: false` entry is added for that series. Every page emits `canonical`, `hreflang="zh-Hans"`, `hreflang="en"`, and `hreflang="x-default"` links paired between both locales.

---

## 5. Content Collections Schema & Placeholder Structure
Defined in `src/content.config.ts` (Astro 5 `glob` loader pointing at `./src/content/materials`):
- **Required fields**: `title`, `locale` (`zh` | `en`), `slugKey`, `category` (`biography` | `documents` | `photographs` | `hangzhou` | `memoirs`), `date`, `materialType`, `source`, `archiveId`, `summary`, `summaryOrigin`.
- **Optional fields**: `subtitle`, `year` (optional so placeholders omit unverified years), `location`, `image`, `imageCaption`.
- **Flags**: `isPlaceholder` (defaults `true`), `featured` (defaults `false`).

Current repository entries (4 paired verified records published; 4 paired `isPlaceholder: true` templates retained on disk only for authoring reference and disabled from the live site):
- **`1928-02-25-lanfang-mourning-ma-donglin.md` (`MDL-BIO-001`, verified primary record — biography)** — Memorial essay 〈悼马东林同志〉 signed “兰芳” (Zhuo Lanfang), dated February 25, 1928 (pp. 29–30; publication title/issue still to be identified), with EXIF-free scan crops, bilingual summary, editorial notes, and verbatim transcription.
- **`1927-04-02-shishi-xinbao-delegation-arrival.md` (`MDL-DOC-003`, verified primary record)** — *Shishi Xinbao* (April 2, 1927, Sheet 2, p. 1) reporting the Hangzhou delegation's April 1 visit to Commander-in-Chief Chiang's headquarters in Shanghai (`〈杭州总工会代表来沪〉`, naming Ma Donglin) and the union's March 29 welcome telegram (`〈杭总工会电迎蒋总司令〉`), with downloadable PDF, full-page scan, side-by-side cropped scan, English translations, and verbatim Traditional Chinese transcriptions.
- **`1927-04-03-shishi-xinbao-shanghai-trip.md` (`MDL-DOC-001`, verified primary record)** — Complete Hangzhou coverage from *Shishi Xinbao* (April 3, 1927, Sheet 1, p. 4): headline lead, Oriental News Agency Hangzhou wire, railway union notice, editor's note, `〈袭击总工会经过〉`, `〈总罢工决定办法〉`, `〈各团体致中央电〉`, Ma Donglin's delegation report and petition (`〈来沪代表之报告〉`, `〈代表上总司令文〉`), and the opposing Workers' Federation account (`〈另一方面之报告〉`, Dagong News Agency), with downloadable PDF, five cropped zoomable scans, bilingual summaries, English translation excerpts, and full verbatim Traditional Chinese transcriptions.
- **`1929-04-12-huabei-ribao-qingdang-list.md` (`MDL-DOC-002`, verified primary record — Ma Donglin excerpt only)** — *Huabei Ribao* (April 12, 1929, Page 7, Party Affairs) reprinting the April 9, 1927 KMT Central Supervisory Committee telegram signatories and `〈中央监察委员会举发之共党名单〉`, focusing strictly on **`馬東林`** listed beside Hangzhou delegation co-signers `宓維琮`, `裘英`, and `梁子光` (cross-referenced to `MDL-DOC-001`), with downloadable PDF, full-page scan, and composite zoomable crop.
- `placeholder-biography.md`, `placeholder-photographs.md`, `placeholder-hangzhou.md`, `placeholder-memoirs.md` (`isPlaceholder: true`, **disabled / excluded from site build**; `biography` now holds `MDL-BIO-001`)

Timeline (`src/data/timeline.ts`) now holds 9 verified primary-source milestones (1926–1929) grounded in `MDL-BIO-001`, `MDL-DOC-003`, `MDL-DOC-001`, and `MDL-DOC-002`, each with per-sentence origin citations and direct links to its archive record.

People Index (`src/data/people.ts`) catalogs all **42 historical figures** named across the four published primary materials (`MDL-BIO-001`, `MDL-DOC-001`–`003`), grouped into 5 categories (`subject-martyrs`, `hangzhou-delegation`, `officials-opponents`, `kmt-committee`, `qingdang-list`) and color-coded by verified wiki/reference coverage: **15** with independent Wikipedia biographies (Jade Green), **10** with credible external references but no standalone Wikipedia entry (Warm Ochre), and **17** archive-mention-only figures (Muted Stone).

---

## 6. Temporary Portrait Provenance
- **Original B&W Print**: `public/images/ma-donglin-original.jpg` — watermark-free monochrome portrait downloaded from `https://www.sohu.com/a/476615203_121123831` (published 2021-07-10).
- **Colorized Restoration**: `public/images/ma-donglin-portrait-color.jpg` — subtle 1920s studio digital colorization generated from the monochrome reference while preserving facial features, hairstyle, and high-collared tunic.
- Both files are cited directly beneath the homepage portrait and can be replaced later once verified archival or family prints are provided.

---

## 7. Directory Layout
```text
public/
  CNAME                               # Custom domain (madonglin.syson.top)
  favicon.svg                         # Seal-style site icon
  images/
    ma-donglin-portrait-color.jpg     # Temporary colorized youth portrait
    ma-donglin-original.jpg           # Temporary original B&W archival print
    materials/
      shishi-xinbao-1927-04-02-full.jpg      # Full-page scan (Sheet 2, Page 1)
      shishi-xinbao-1927-04-02-hangzhou.jpg  # Composite of 〈杭州总工会代表来沪〉 & 〈杭总工会电迎蒋总司令〉
      shishi-xinbao-1927-04-03-full.jpg      # Full-page scan (Sheet 1, Page 4)
      shishi-xinbao-1927-04-03-headline.jpg  # Composite of headline lead, Oriental wire, railway notice & editor's note
      shishi-xinbao-1927-04-03-strike-bg.jpg # Cropped scan of attack account, strike terms & Wuhan telegram
      shishi-xinbao-1927-04-03-report.jpg    # Cropped scan of 〈来沪代表之报告〉
      shishi-xinbao-1927-04-03-petition.jpg  # Cropped composite of 〈代表上总司令文〉 & signatures
      shishi-xinbao-1927-04-03-opposite.jpg  # Cropped scan of 〈另一方面之报告〉 (Dagong News Agency)
      huabei-ribao-1929-04-12-full.jpg       # Full-page scan (Page 7, Party Affairs)
      huabei-ribao-1929-04-12-ma-donglin-list.jpg # Composite of signatories, heading & Ma Donglin columns
      lanfang-1928-ma-donglin-full.jpg       # Full spread of 〈悼马东林同志〉 (pp. 29–30)
      lanfang-1928-ma-donglin-p29.jpg        # Cropped scan of p. 29
      lanfang-1928-ma-donglin-p30.jpg        # Cropped scan of p. 30
  docs/
    shishi-xinbao-1927-04-02.pdf      # Original newspaper PDF
    shishi-xinbao-1927-04-03.pdf      # Original newspaper PDF
    huabei-ribao-1929-04-12.pdf       # Original newspaper PDF

src/
  content.config.ts                   # Astro 5 collection schema
  content/materials/{zh,en}/*.md      # Paired bilingual entries (MDL-BIO-001, MDL-DOC-001..003 + disabled placeholders)
  data/
    people.ts                         # Verified 42-person directory with wiki-status color coding
    timeline.ts                       # Verified primary-source chronology (9 milestones)
  i18n/ui.ts                          # CitedText type, categories, UI dictionary, base-aware routing helpers
  utils/rehype-base-path.mjs          # Rehype plugin prefixing Markdown links/scans with Astro base path
  styles/global.css                   # Archival monograph stylesheet & .origin-tag styling
  layouts/BaseLayout.astro            # Shared shell, header, lang switcher, footer, lightbox
  components/                         # Shared Astro views + OriginTag.astro
  pages/                              # Chinese default routes & /en/ English routes
```

---

## 8. Adding Materials & Deployment (Live on `https://madonglin.syson.top`)
- **Local Commands**: `npm install`, `npm run dev`, `npm run check`, `npm run build`, `npm run preview`.
- **Adding Entries**: See `README.md` for the exact Markdown frontmatter template, file paths, and per-sentence `<cite class="origin-tag">` requirement.
- **Production Hosting (GitHub Pages + Cloudflare DNS)**: Deployed via GitHub Actions (`.github/workflows/deploy.yml`, `actions/deploy-pages@v4`) from `marktjs/madonglin-memorial` with `public/CNAME`, `SITE_URL=https://madonglin.syson.top`, and `BASE_PATH=/`. Cloudflare DNS routes `madonglin.syson.top` via a DNS-only `CNAME` record pointing to `marktjs.github.io` (HTTPS enforced by GitHub Pages, zero local-machine hosting).
- **Previous Hosting (Migration Interim)**: Previously deployed as static-assets-only Worker `madonglin-memorial` on Cloudflare Workers during cutover.

---

## 9. Verification Checklist
- `npm run check` — 0 errors, 0 warnings, 0 hints.
- `npm run build` — 106 static HTML pages + `sitemap-index.xml` (only verified `isPlaceholder: false` entries, non-empty series, and 42 paired People profiles).
- Automated link & SEO audit — 0 broken internal links/assets, valid paired `zh-Hans`/`en` `hreflang` targets.
- Disabled-placeholder audit — 0 `placeholder` routes/files in `dist/` and 0 visible `占位` / `placeholder` text across all rendered pages.
- Sentence-origin audit — every prose sentence across all rendered pages displays an inline `.origin-tag`.
- `.gitignore` excludes `node_modules/`, `dist/`, and `.astro/`.

---

## 10. Living Plan Policy & Change Log

> **Rule**: Every change made to this website (design, structure, routes, schema, portrait, historical materials, citations, or deployment configuration) **must** be reflected in `plan.md`—updating any affected sections above and recording a brief entry in the change log below.

| Date | Summary of Change | Affected Files / Sections |
| --- | --- | --- |
| 2026-12-25 | Initial Astro 5 bilingual (`zh` / `en`) archive scaffold built for `madonglin.syson.top`, with temporary colorized + original B&W portrait switcher, archival monograph styling, lightbox zoom, search/filter index, and 28 static routes. | `astro.config.mjs`, `src/`, `public/`, `README.md`, Sections 1–9 |
| 2026-12-25 | Removed all unprovided historical content and replaced entries/timeline with clean structural placeholders; added mandatory per-sentence origin attribution (`OriginTag.astro`, `CitedText`, required `summaryOrigin`); documented full implemented plan in `plan.md`. | `src/components/OriginTag.astro`, `src/styles/global.css`, `src/i18n/ui.ts`, `src/content.config.ts`, `src/content/materials/`, `src/data/timeline.ts`, all views/layout, `README.md`, `plan.md` |
| 2026-12-25 | Established the Living Plan Policy requiring every subsequent website change to be reflected in `plan.md` with an updated change log entry. | `plan.md` (Section 10) |
| 2026-12-25 | Added first verified primary historical material **`MDL-DOC-001`**: *《时事新报》民国十六年四月三日* (Sheet 1, Page 4) documenting Ma Donglin's delegation trip to Shanghai (`〈来沪代表之报告〉` and `〈代表上总司令文〉`), including bilingual summary, full verbatim Traditional Chinese transcription, English translation excerpts, downloadable PDF, two zoomable cropped scans, and per-sentence origin citations; replaced `placeholder-documents.md`; updated UI status labels, `.inline-scan-figure`/`.download-pdf-link` styles, `timeline.ts` Period II link, and `AboutView.astro`. | `public/docs/shishi-xinbao-1927-04-03.pdf`, `public/images/materials/shishi-xinbao-1927-04-03-*.jpg`, `src/content/materials/{zh,en}/1927-04-03-shishi-xinbao-shanghai-trip.md`, `src/data/timeline.ts`, `src/i18n/ui.ts`, `src/styles/global.css`, `src/components/AboutView.astro`, `plan.md` (Sections 1, 4, 5, 7, 10) |
| 2026-12-25 | Expanded **`MDL-DOC-001`** to include a dedicated cropped scan, bilingual summary, English translation excerpt, editorial notes, and complete verbatim Traditional Chinese transcription of the opposing party's report **`〈另一方面之报告〉` (大公通信社稿)** printed on the same page, with per-sentence origin citations. | `public/images/materials/shishi-xinbao-1927-04-03-opposite.jpg`, `src/content/materials/{zh,en}/1927-04-03-shishi-xinbao-shanghai-trip.md`, `plan.md` (Sections 5, 7, 10) |
| 2026-12-25 | Completed **`MDL-DOC-001`** coverage of all remaining Hangzhou background reporting on Sheet 1, Page 4 of *《时事新报》* (headline lead `〈杭州昨日已复业〉`, `〈东方社一日杭州电〉`, `〈沪杭甬铁路南站工会消息〉`, editor's note, `〈袭击总工会经过〉`, `〈总罢工决定办法〉`, and `〈各团体致中央电〉`), adding two zoomable cropped scans, bilingual background summaries, English translation excerpts, full verbatim Traditional Chinese transcriptions, editorial notes, and per-sentence origin citations. | `public/images/materials/shishi-xinbao-1927-04-03-headline.jpg`, `public/images/materials/shishi-xinbao-1927-04-03-strike-bg.jpg`, `src/content/materials/{zh,en}/1927-04-03-shishi-xinbao-shanghai-trip.md`, `plan.md` (Sections 5, 7, 10) |
| 2026-12-25 | Added second verified primary historical material **`MDL-DOC-002`**: *《华北日报》民国十八年四月十二日第七版（党务）* focused strictly on Ma Donglin per user instruction — transcribing and summarizing only the April 9, 1927 telegram heading/signatories and the Columns 1–4 excerpt of `〈中央监察委员会举发之共党名单〉` listing **`馬東林`** alongside `宓維琮`, `裘英`, and `梁子光` (cross-referenced to `MDL-DOC-001`), with downloadable PDF, full-page scan, composite cropped scan, per-sentence origin citations, and updated UI status copy. | `public/docs/huabei-ribao-1929-04-12.pdf`, `public/images/materials/huabei-ribao-1929-04-12-{full,ma-donglin-list}.jpg`, `src/content/materials/{zh,en}/1929-04-12-huabei-ribao-qingdang-list.md`, `src/i18n/ui.ts`, `src/components/AboutView.astro`, `plan.md` (Sections 1, 4, 5, 7, 9, 10) |
| 2026-12-25 | Prepared standalone repository for GitHub Pages preview (`*.github.io/madonglin-memorial/`): added `SITE_URL`/`BASE_PATH` env support in `astro.config.mjs`, created `src/utils/rehype-base-path.mjs` for Markdown links/scans, added `withBase`/`assetPath` helpers in `src/i18n/ui.ts`, updated `BaseLayout`/`HomeView`/`MaterialDetailView`, temporarily removed `public/CNAME`, added `.github/workflows/deploy.yml`, updated `README.md`, and initialized standalone git repo on `main`. | `astro.config.mjs`, `src/utils/rehype-base-path.mjs`, `src/i18n/ui.ts`, `src/layouts/BaseLayout.astro`, `src/components/{HomeView,MaterialDetailView}.astro`, `.github/workflows/deploy.yml`, `public/CNAME` (removed), `README.md`, `plan.md` (Sections 1, 7, 8, 10) |
| 2026-12-25 | Added third verified primary historical material **`MDL-DOC-003`**: *《时事新报》民国十六年四月二日* (Sheet 2, Page 1) — transcribing and summarizing `〈杭州总工会代表来沪〉` (April 1 visit to Chiang's headquarters naming Ma Donglin) and `〈杭总工会电迎蒋总司令〉` (March 29 welcome telegram), with PDF, full-page scan, composite scan, cross-references to `MDL-DOC-001` & `MDL-DOC-002`, and per-sentence origin citations; deployed live to **`https://madonglin.syson.top`** via Cloudflare Workers Static Assets (`madonglin-memorial`). | `public/docs/shishi-xinbao-1927-04-02.pdf`, `public/images/materials/shishi-xinbao-1927-04-02-{full,hangzhou}.jpg`, `src/content/materials/{zh,en}/1927-04-02-shishi-xinbao-delegation-arrival.md`, `src/i18n/ui.ts`, `src/components/AboutView.astro`, `plan.md` (Sections 1, 4, 5, 7, 8, 9, 10) |
| 2026-12-25 | Configured repository for **GitHub Pages** custom-domain hosting at `https://madonglin.syson.top` (`marktjs/madonglin-memorial`): restored `public/CNAME`, switched `.github/workflows/deploy.yml` to `SITE_URL=https://madonglin.syson.top` and `BASE_PATH=/`, and updated `README.md` and `plan.md` for Cloudflare DNS `CNAME -> marktjs.github.io` (DNS-only). | `public/CNAME`, `.github/workflows/deploy.yml`, `README.md`, `plan.md` (Sections 1, 7, 8, 10) |
| 2026-12-25 | Disabled all placeholders (`isPlaceholder: true`) and empty series across the live build (16 static HTML pages), replaced `timeline.ts` placeholder slots with 3 primary-source milestones strictly cited from `MDL-DOC-001`–`003`, cleaned placeholder copy across `ui.ts` and `AboutView.astro`, and synced `plan.md` and `README.md`. | `src/pages/archive/[slug].astro`, `src/pages/en/archive/[slug].astro`, `src/pages/collections/[category].astro`, `src/pages/en/collections/[category].astro`, `src/components/{HomeView,ArchiveIndexView,CollectionView,MaterialDetailView,AboutView}.astro`, `src/data/timeline.ts`, `src/i18n/ui.ts`, `README.md`, `plan.md` (Sections 1, 4, 5, 9, 10) |
| 2026-12-25 | Optimized website for cellphone/mobile browsing: added `viewport-fit=cover` and `theme-color`, upgraded lightbox to full-screen on mobile with 1-tap zoom toggle (`Zoom in / Fit screen`) and pinch-zoom, implemented compact 2-row sticky mobile header, 44px touch targets, 16px iOS-safe search inputs, touch-visible portrait zoom badge, wrapped `.origin-tag` citations and PDF buttons, safe-area footer insets, and zero horizontal overflow. | `src/layouts/BaseLayout.astro`, `src/i18n/ui.ts`, `src/styles/global.css`, `plan.md` (Sections 2, 10) |
| 2026-12-25 | Added **`MDL-BIO-001`** (biography): 兰芳〈悼马东林同志〉, dated 1928-02-25, pp. 29–30 (publication title/issue still to be identified), with EXIF-free scan crops, bilingual summary, editorial notes (the text's “去年二月八日” read as 8 Feb 1928) and verbatim transcription; added 5 timeline milestones (1926–1928) and updated record counts. | `src/content/materials/{zh,en}/1928-02-25-lanfang-mourning-ma-donglin.md`, `public/images/materials/lanfang-1928-ma-donglin-{full,p29,p30}.jpg`, `src/data/timeline.ts`, `src/i18n/ui.ts`, `src/components/AboutView.astro` |
| 2026-12-25 | Added bilingual **人物 / People** section (`/people/`, `/en/people/`, plus 42 paired profile pages — **106 static HTML pages total**) covering all 42 historical figures mentioned in `MDL-BIO-001` and `MDL-DOC-001`–`003`, with verified Wikipedia/external reference links, per-sentence origin citations, interactive status/group filters, search, homepage summary banner, and 3-color wiki-coverage coding (Jade Green = 15 Wikipedia entries, Warm Ochre = 10 external references, Muted Stone = 17 archive-only). | `src/data/people.ts`, `src/components/{PeopleIndexView,PersonDetailView,HomeView}.astro`, `src/pages/{,en/}people/{index,[slug]}.astro`, `src/layouts/BaseLayout.astro`, `src/i18n/ui.ts`, `src/styles/global.css`, `README.md`, `plan.md` (Sections 2, 4, 5, 7, 9, 10) |
| 2026-12-25 | Added bilingual **报刊 / Publications** pages (`/publications/`, five profiles with outside reference links) and `src/middleware.ts`, which links every person and publication named in page text to its page on this site. Outside links on people pages are kept. | `src/data/publications.ts`, `src/components/Publication{sIndex,Detail}View.astro`, `src/pages/{,en/}publications/`, `src/middleware.ts`, `src/layouts/BaseLayout.astro`, `src/i18n/ui.ts`, `src/styles/global.css` |
| 2026-12-25 | Added nine people pages for figures named on the publication pages (group `publishers`; 51 people total), linked from those pages and from name mentions. 张竹平 and 陈德徵 have no verified encycledia article and are marked as reference-only. | `src/data/people.ts`, `src/data/publications.ts`, `src/components/PersonDetailView.astro`, `src/i18n/ui.ts`, `src/middleware.ts` |
| 2026-12-25 | Added **`MDL-HZ-001`**: excerpts from 李云汉《从容共到清党》ch. 10 (passage images rendered from the e-book text and labelled as such, transcription, no book file). `*.epub` added to `.gitignore`. | `src/content/materials/{zh,en}/li-yunhan-qingdang-hangzhou.md`, `public/images/materials/li-yunhan-qingdang-*.jpg`, `src/data/people.ts`, `src/i18n/ui.ts` |
