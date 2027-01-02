I want to build a website to store historical materials for 马东林 
马东林是中国近代农民运动领导人物之一 
The website will be used for store historical first hand and secondary material describing Ma Donglin's life and the history of Hangzhou at his time. 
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

## 4. Bilingual Architecture & Route Map (270 Static Pages)
Both locales share reusable view components in `src/components/` (`HomeView`, `BiographyView`, `ArchiveIndexView`, `CollectionView`, `MaterialDetailView`, `PeopleIndexView`, `PersonDetailView`, `PublicationsIndexView`, `PublicationDetailView`, `TimelineView`, `AboutView`) wrapped by `src/layouts/BaseLayout.astro`. Placeholder records (`isPlaceholder: true`) and empty series are excluded automatically at build time:

| Page | Chinese Route (Default) | English Route |
| --- | --- | --- |
| Home (portrait + 《马东林传》 feature + directory + people summary) | `/` | `/en/` |
| Editorial Biography (《马东林传》, 6 chapters, sentence-cited) | `/biography/` | `/en/biography/` |
| Full Archive Index (filter + search) | `/archive/` | `/en/archive/` |
| Series: 壹 · Biography & Chronology | `/collections/biography/` | `/en/collections/biography/` |
| Series: 贰 · Primary Documents | `/collections/documents/` | `/en/collections/documents/` |
| Series: 叁 · Secondary Sources (`MDL-HZ-001`) | `/collections/secondary/` | `/en/collections/secondary/` |
| Series: 肆 · Hangzhou in His Era (`MDL-HZ-002`) | `/collections/hangzhou/` | `/en/collections/hangzhou/` |
| Archive Entry Pages (7 verified records, paired) | `/archive/<slugKey>/` | `/en/archive/<slugKey>/` |
| People Index (color-coded directory of 108 figures) | `/people/` | `/en/people/` |
| Person Profile Pages (108 figures, paired) | `/people/<slug>/` | `/en/people/<slug>/` |
| Publications Index (paired) | `/publications/` | `/en/publications/` |
| Dual-Sided Life Chronology | `/timeline/` | `/en/timeline/` |
| About & Editorial Policy | `/about/` | `/en/about/` |

Other series routes (`/collections/{photographs,memoirs}/`) are automatically re-enabled as soon as a verified `isPlaceholder: false` entry is added for that series. Every page emits `canonical`, `hreflang="zh-Hans"`, `hreflang="en"`, and `hreflang="x-default"` links paired between both locales.

---

## 5. Content Collections Schema & Placeholder Structure
Defined in `src/content.config.ts` (Astro 5 `glob` loader pointing at `./src/content/materials`):
- **Required fields**: `title`, `locale` (`zh` | `en`), `slugKey`, `category` (`biography` | `documents` | `secondary` | `hangzhou` | `photographs` | `memoirs`), `date`, `materialType`, `source`, `archiveId`, `summary`, `summaryOrigin`.
- **Optional fields**: `subtitle`, `year` (optional so placeholders omit unverified years), `location`, `image`, `imageCaption`.
- **Flags**: `isPlaceholder` (defaults `true`), `featured` (defaults `false`), `addedOrder` (optional number used to sort newest-added records first on homepage, archive, and collection listings).

Current repository entries (4 paired verified records published; 4 paired `isPlaceholder: true` templates retained on disk only for authoring reference and disabled from the live site):
- **`1928-02-25-lanfang-mourning-ma-donglin.md` (`MDL-BIO-001`, verified primary record — biography)** — Memorial essay 〈悼马东林同志〉 signed “兰芳” (Zhuo Lanfang), dated February 25, 1928 (pp. 29–30; publication title/issue still to be identified), with EXIF-free scan crops, bilingual summary, editorial notes, and verbatim transcription.
- **`1927-04-02-shishi-xinbao-delegation-arrival.md` (`MDL-DOC-003`, verified primary record)** — *Shishi Xinbao* (April 2, 1927, Sheet 2, p. 1) reporting the Hangzhou delegation's April 1 visit to Commander-in-Chief Chiang's headquarters in Shanghai (`〈杭州总工会代表来沪〉`, naming Ma Donglin) and the union's March 29 welcome telegram (`〈杭总工会电迎蒋总司令〉`), with downloadable PDF, full-page scan, side-by-side cropped scan, English translations, and verbatim Traditional Chinese transcriptions.
- **`1927-04-03-shishi-xinbao-shanghai-trip.md` (`MDL-DOC-001`, verified primary record)** — Complete Hangzhou coverage from *Shishi Xinbao* (April 3, 1927, Sheet 1, p. 4): headline lead, Oriental News Agency Hangzhou wire, railway union notice, editor's note, `〈袭击总工会经过〉`, `〈总罢工决定办法〉`, `〈各团体致中央电〉`, Ma Donglin's delegation report and petition (`〈来沪代表之报告〉`, `〈代表上总司令文〉`), and the opposing Workers' Federation account (`〈另一方面之报告〉`, Dagong News Agency), with downloadable PDF, five cropped zoomable scans, bilingual summaries, English translation excerpts, and full verbatim Traditional Chinese transcriptions.
- **`1929-04-12-huabei-ribao-qingdang-list.md` (`MDL-DOC-002`, verified primary record — Ma Donglin excerpt only)** — *Huabei Ribao* (April 12, 1929, Page 7, Party Affairs) reprinting the April 9, 1927 KMT Central Supervisory Committee telegram signatories and `〈中央监察委员会举发之共党名单〉`, focusing strictly on **`馬東林`** listed beside Hangzhou delegation co-signers `宓維琮`, `裘英`, and `梁子光` (cross-referenced to `MDL-DOC-001`), with downloadable PDF, full-page scan, and composite zoomable crop.
- `placeholder-biography.md`, `placeholder-photographs.md`, `placeholder-hangzhou.md`, `placeholder-memoirs.md` (`isPlaceholder: true`, **disabled / excluded from site build**; `biography` now holds `MDL-BIO-001`)

Editorial Biography (`src/data/biography.ts`, served at `/biography/` & `/en/biography/` and linked from the homepage hero, banner, and header nav) presents a 6-chapter monograph **《马东林传》 / *Biography of Ma Donglin*** synthesized strictly from `MDL-BIO-001`, `MDL-DOC-001`–`004`, `MDL-HZ-002` (`《邵元冲日记》` in `肆 · 同时期杭州`), and `MDL-HZ-001` (`《从容共到清党》` reclassified under `叁 · 二手史料 / Secondary Sources`). Every prose sentence carries an inline origin citation and explicitly notes open gaps (unrecorded birth year, unstated execution site, textual variants, and standpoint of opposing/secondary accounts).

Timeline (`src/data/timeline.ts`) is now a **dual-sided Life Chronology** (`生平年表`, `track: 'ma' | 'hangzhou'`) ordered strictly by event date (**15 milestones total**: 9 Ma Donglin life events on the left in cinnabar `#8b3427` from Early Years → Feb. 8, 1928, opposite 6 contemporary Hangzhou/Zhejiang background events on the right in slate-teal `#285963` from Oct. 16, 1926 → Apr. 27, 1927), with interactive track filters (`全部对照` / `马东林生平` / `杭州同时期背景`), multi-source archive chips, and per-sentence origin citations.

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
    biography.ts                      # Sentence-cited 6-chapter editorial biography (《马东林传》)
    people.ts                         # Verified 108-person directory with wiki-status color coding
    publications.ts                   # Verified publication directory
    timeline.ts                       # Dual-sided chronology (9 Ma + 6 Hangzhou = 15 milestones)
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

> **Rule (materials → wiki)**: Every time a historical material is added, the **people** wiki (`src/data/people.ts`) and the **journal/publication** wiki (`src/data/publications.ts`) must be supplemented in the same change: a page for each newly named person and for each newly used or cited publication, each linked from the text, with a source for every sentence. Outside reference links are kept on these wiki pages; only verified links are added.
>
> **Rule (source precedence)**: Contemporary historical sources prevail over later accounts. Family memory and documentary literature (纪实文学) may be cited in 《马东林传》 only with a label in the sentence itself; documentary-literature content does not go into the homepage introduction.
>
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
| 2026-12-25 | Added the materials→wiki rule (§10) and **`MDL-HZ-002`**: Eastern Route Army background excerpts from 李云汉《从容共到清党》chs. 9–10, with 25 people pages (new group `northern-expedition`), two publication pages and a timeline entry. | `src/content/materials/{zh,en}/li-yunhan-dongluju-hangzhou.md`, `public/images/materials/li-yunhan-dongluju-*.jpg`, `src/data/{people,publications,timeline}.ts`, `src/middleware.ts`, `src/i18n/ui.ts` |
| 2026-12-25 | Revised bilingual mission statement (“建馆初衷” / “Purpose”) and matching homepage/bio/meta copy to “中国近代农民运动领导人物之一” (“one of the leaders of the modern Chinese peasant movement”) and “一手与二手历史资料” (“first-hand and secondary historical materials”). | `src/components/AboutView.astro`, `src/i18n/ui.ts`, `src/data/people.ts`, `plan.md` (top brief & Section 10) |
| 2026-12-25 | Combined the two Li Yunhan *From Admitting the Communists to the Party Purge* entries (`MDL-HZ-001` and `MDL-HZ-002`) into a single bilingual record **`MDL-HZ-001`** (`li-yunhan-qingdang-hangzhou`, 6 passage images + 6 verbatim passages); removed `li-yunhan-dongluju-hangzhou.md`; updated and deduplicated cross-references across `people.ts`, `publications.ts`, `timeline.ts`, `ui.ts`, and `AboutView.astro`. | `src/content/materials/{zh,en}/li-yunhan-qingdang-hangzhou.md`, `src/content/materials/{zh,en}/li-yunhan-dongluju-hangzhou.md` (removed), `src/data/{people,publications,timeline}.ts`, `src/i18n/ui.ts`, `src/components/AboutView.astro`, `plan.md` (Section 10) |
| 2026-12-25 | Refactored **`/timeline/` & `/en/timeline/`** into **Ma Donglin’s event-year Life Chronology (`生平年表`)** distinct from source-publication order: 9 biographical milestones (Early Years → 1926 → 1927 → Feb. 8, 1928) extracted from all 6 archive records with multi-source `relatedMaterials` archive chips and updated bilingual UI copy. | `src/data/timeline.ts`, `src/components/TimelineView.astro`, `src/i18n/ui.ts`, `src/styles/global.css`, `plan.md` (Sections 4, 5, 10) |
| 2026-12-25 | Upgraded **`/timeline/` & `/en/timeline/`** to a **dual-sided timeline**: Ma Donglin’s 9 life milestones on the left (cinnabar `#8b3427`) opposite 6 contemporary Hangzhou/Zhejiang background events on the right (slate-teal `#285963`, Oct. 1926 – Apr. 1927; 15 total), with interactive track filters, desktop column labels, mobile single-spine collapse, and per-sentence origin citations. | `src/data/timeline.ts`, `src/components/TimelineView.astro`, `src/i18n/ui.ts`, `src/styles/global.css`, `plan.md` (Sections 5, 10) |
| 2026-12-25 | Added category **`叁 · 二手史料` (`secondary`)** and reclassified **`MDL-HZ-001`** (`li-yunhan-qingdang-hangzhou`) under `secondary` while retaining **`MDL-HZ-002`** (`shao-yuanchong-diary-hangzhou-1927`) under **`肆 · 同时期杭州`** (4 active series in 2×2 desktop grid, 7 records total, 108 people); wrote bilingual 6-chapter sentence-cited editorial biography **`《马东林传》`** (`/biography/` & `/en/biography/`) incorporating `MDL-HZ-002`; updated homepage introduction, header nav, and featured biography banner linking to `/biography/`. | `src/content.config.ts`, `src/content/materials/{zh,en}/li-yunhan-qingdang-hangzhou.md`, `src/data/biography.ts`, `src/components/{BiographyView,HomeView}.astro`, `src/pages/{,en/}biography.astro`, `src/layouts/BaseLayout.astro`, `src/i18n/ui.ts`, `src/styles/global.css`, `plan.md` (Sections 4, 5, 7, 10) |
| 2026-12-26 | Reorganized **`MDL-HZ-001`** (`li-yunhan-qingdang-hangzhou`, zh & en) into two clearly separated in-page sections with jump links: **Part I** (content directly relevant to Ma Donglin — Supervisory Committee meetings & wanted list, 2 images + 2 verbatim passages) and **Part II** (contemporary Hangzhou & Zhejiang background — Eastern Route Army & purge, 4 images + 4 verbatim passages). | `src/content/materials/{zh,en}/li-yunhan-qingdang-hangzhou.md`, `plan.md` (Section 10) |
| 2026-12-26 | Added `addedOrder` to material schema and all 8 active bilingual records so `已录入史料总目` / `Published Archive Records`, `/archive/`, and series listings display newest-added records first (`MDL-DOC-005` → `MDL-HZ-002` → `MDL-HZ-001` → `MDL-DOC-004` → `MDL-BIO-001` → `MDL-DOC-003` → `MDL-DOC-002` → `MDL-DOC-001`); confirmed and polished **`MDL-HZ-002`** (*Shao Yuanchong Diary*) under **`肆 · 同时期杭州`** and the Hangzhou background track of `/timeline/` (noting April 16 Party HQ and April 22 *Minguo Ribao* takeovers); aligned `MDL-DOC-005` wording in `biography.ts` and `AboutView.astro`. | `src/content.config.ts`, `src/content/materials/{zh,en}/*.md`, `src/components/{HomeView,ArchiveIndexView,CollectionView,AboutView}.astro`, `src/data/{timeline,biography}.ts`, `plan.md` (Sections 5, 10) |
| 2026-12-26 | Added a bilingual under-construction notice banner (`.home-wip-strip`, “施工中…” / “Under Construction…”) at the top of the homepage (`/`, `/en/`) informing visitors that the site is still a temporary work-in-progress, with inline origin attribution. | `src/i18n/ui.ts`, `src/components/HomeView.astro`, `src/styles/global.css`, `plan.md` (Section 10) |
| 2026-12-25 | Added **`MDL-HZ-002`**: excerpts from 《邵元冲日记》pp. 317–321 (April 10–29, 1927; printed-page scans plus transcription), 32 people pages, two publication pages and a timeline entry. Source PDF kept local (`*z-library*` added to `.gitignore`). | `src/content/materials/{zh,en}/shao-yuanchong-diary-hangzhou-1927.md`, `public/images/materials/shao-yuanchong-diary-*.jpg`, `src/data/{people,publications,timeline}.ts`, `src/middleware.ts`, `src/i18n/ui.ts`, `src/components/AboutView.astro` |
| 2026-12-26 | Added **`MDL-DOC-005`** (documents): Wu Zhihui’s 1927 petition to the Supervisory Committee (《吴稚晖反共文汇》pp. 1–13) and one Hangzhou passage (p. 94), page images plus transcription; 16 people pages and one publication page. The source PDF is not committed. | `src/content/materials/{zh,en}/wu-zhihui-1927-petition.md`, `public/images/materials/wu-zhihui-fangong-*.jpg`, `src/data/{people,publications,biography}.ts`, `src/middleware.ts`, `src/i18n/ui.ts`, `src/components/AboutView.astro` |
| 2026-12-26 | Added a “读者须知 / A Note to Readers” section to the About page: the site is primarily an archive, some content is AI-generated from the sources, and readers are encouraged to read the sources and draw their own conclusions. | `src/components/AboutView.astro` |
| 2026-12-26 | Added category **`柒 · 纪念名胜` (`sites`)** and **`MDL-SITE-001`** (`qingzhiwu-corridor-plaque`): photographs and transcription of the Ma Donglin plaque in the Qingzhiwu corridor, Hangzhou, with a comparison against MDL-BIO-001. | `src/content/materials/{zh,en}/`, `src/i18n/ui.ts`, `src/content.config.ts` |
| 2026-12-26 | Added **`MDL-SITE-002`** (`nanshan-martyrs-cemetery-stele`): old photograph and transcription of the 1983 inscription on the back of Ma Donglin’s tomb stele, Nanshan Martyrs’ Cemetery, compared with MDL-BIO-001 and MDL-SITE-001. | `src/content/materials/{zh,en}/`, `public/images/materials/` |
| 2026-12-26 | Updated the homepage introduction, biography, timeline execution entry and Ma Donglin people page with birth year 1906, native place Sheng County and the execution site, each attributed to the 1983 tomb stele (MDL-SITE-002). | `src/i18n/ui.ts`, `src/data/{biography,timeline,people}.ts` |
| 2026-12-26 | Added **`MDL-DOC-006`** (`1951-04-19-martyr-family-certificate`): 1951 East China Military Region martyr’s family certificate no. 107, with transcription; nine people pages (group `martyr-certificate`). | `src/content/materials/{zh,en}/`, `src/data/people.ts`, `src/i18n/ui.ts`, `src/components/AboutView.astro` |
| 2026-12-26 | Recorded from family accounts that 马烈诚 is Ma Donglin’s son and that the native place is Sheng County; added a biography sentence on the 1951 certificate. | `src/data/{people,biography}.ts`, `src/i18n/ui.ts`, `src/content/materials/{zh,en}/` |
| 2026-12-26 | Added **`MDL-MEM-001`** (memoirs, `family-memory-ma-ping`): excerpts and pictures from Ma Ping’s deck “我的爷爷马东林”; home addresses cropped out of the 1983/2014 certificates; 14 people pages; `*.pptx` git-ignored. | `src/content/materials/{zh,en}/`, `src/data/people.ts`, `src/i18n/ui.ts`, `.gitignore` |
| 2026-12-26 | Added **`MDL-DOC-007`** (1983 certificate of revolutionary martyr, stub cropped); wrote the family account of his birth surname and adoption into the biography; recorded Ma Ping as granddaughter; noted that 《红旗》 postdates the obituary and 《布尔塞维克》 is the likelier source. | `src/content/materials/`, `src/data/{biography,people}.ts`, `src/i18n/ui.ts`, `.gitignore` |
| 2026-12-26 | Brought the homepage introduction, biography and timeline up to date with the family material, exhibition panels, certificates and stele (birth and adoption, 1926 Party entry, Yalan branch, county and district committees, prison poem, 1951/1983/2014 recognition), each cited by source. | `src/i18n/ui.ts`, `src/data/{biography,timeline}.ts` |
| 2026-12-26 | Added Ma Ping’s full speech text to **`MDL-MEM-001`** with cross-checks; 12 people pages and 7 publication pages. | `src/content/materials/{zh,en}/family-memory-ma-ping.md`, `src/data/{people,publications}.ts` |
| 2026-12-26 | Added the armed squad, those arrested with Ma and the 1982 grave relocation (family speech) to the biography and timeline. | `src/data/{biography,timeline}.ts` |
| 2026-12-26 | Extended the Hangzhou track of the timeline to 1920–1928 (13 entries) from the Hangzhou party chronology, Shao Yuanchong’s diary (pp. 326, 341, 351) and party-history pages; added people pages for new names. | `src/data/{timeline,people}.ts` |
| 2026-12-27 | Made the 1927 date of the Yalan village branch explicit in the biography, timeline and homepage; the 1926 timeline entry now names only the recruitment of Ma Guohua. | `src/i18n/ui.ts`, `src/data/{biography,timeline}.ts` |
| 2026-12-28 | Source tags now show as small numbered markers that open on click, with a page button to show all; full text still prints. | `src/layouts/BaseLayout.astro`, `src/styles/global.css` |
| 2026-12-28 | Opened source tags now link to the archive records they cite (matched by archive number or title). | `src/data/sources.ts`, `src/middleware.ts`, `src/styles/global.css` |
| 2026-12-28 | Linked the biography, dual-track chronology, people index and publication index named in the homepage introduction. | `src/components/HomeView.astro`, `src/styles/global.css` |
| 2026-12-28 | Added photo records MDL-PHO-001..003 from existing images, numbered categories consecutively, and turned the header archive link into a category menu. | `src/content/materials/{zh,en}/`, `src/i18n/ui.ts`, `src/layouts/BaseLayout.astro` |
| 2026-12-28 | MDL-PHO-002 and 003 now show thumbnails that link to the records holding the full images. | `src/content/materials/{zh,en}/`, `src/styles/global.css` |
| 2026-12-28 | Photo archive entries show thumbnails in the collection, archive index and related-record lists. | `src/components/` |
| 2026-12-28 | Photo previews link straight to the picture inside its source record. | `src/content/materials/{zh,en}/`, `src/styles/global.css` |
| 2026-12-28 | Identified the April 1, 1927 NRA General Headquarters “马秘书处长 / Secretariat Chief Ma” in `src/data/biography.ts` as likely **马文车 (Ma Wenche)** and registered his title/name aliases in `src/middleware.ts` so all mentions across the biography, timeline, and archive auto-link to `/people/ma-wenche/`. | `src/data/biography.ts`, `src/middleware.ts`, `plan.md` (Section 10) |
| 2026-12-28 | Added **`MDL-LIT-001`** (`huang-renke-lujun-jianyu`, secondary series, not featured): summary and short quotations from the documentary-literature book 黄仁柯《陆军监狱》 (1993), no page scans and no book file; labelled paragraphs in biography chapters 1, 2, 4 and 5; family-memory label added where missing; four people pages (new group `literature-record`) and one publication page. Homepage text unchanged. | `src/content/materials/{zh,en}/`, `src/data/{biography,people,publications,sources}.ts`, `src/i18n/ui.ts`, `src/middleware.ts` |
| 2026-12-28 | Recorded from family memory that Ma Donglin’s wife was 李素珍 (the documentary-literature book has 李舍珍): people page renamed to `li-suzhen`, a labelled biography sentence and a comparison line added. | `src/data/{biography,people,publications}.ts`, `src/content/materials/{zh,en}/`, `src/middleware.ts` |
| 2026-12-28 | Renamed 历史影像 / Archival Photographs to **影像档案 / Image Archive**; its page now gathers every picture and scan on the site (built from the records), each with zoom and a link to its record, and pictures on record pages link back to it. | `src/utils/images.ts`, `src/components/{ImageGallery,CollectionView,MaterialDetailView}.astro`, `src/i18n/ui.ts`, `src/styles/global.css` |
| 2026-12-28 | `MDL-LIT-001`: added the 18 cited pages of 《陆军监狱》 as page images with transcription (checked against the scans) and per-page summaries, at the user’s request; people pages for newly named figures and two publication pages. | `public/images/materials/lujun-jianyu-p*.jpg`, `src/content/materials/{zh,en}/`, `src/data/{people,publications}.ts` |
| 2026-12-28 | Removed records MDL-PHO-001..003; the 影像档案 page alone holds all pictures, including the two portraits, and stays listed although it has no records. | `src/content/materials/`, `src/components/`, `src/utils/images.ts`, `src/data/sources.ts`, `src/pages/` |
| 2026-12-28 | The image archive holds photographs and certificates only; book, journal and newspaper scans stay with their records. | `src/utils/images.ts`, `src/components/{ImageGallery,MaterialDetailView}.astro`, `src/i18n/ui.ts` |
| 2026-12-28 | 黄仁柯 people page: biography from the China Writers Association member page; moved to a new group `source-authors` (史料作者), as the author of a source and not a person it records. | `src/data/people.ts`, `src/i18n/ui.ts` |
| 2026-12-28 | Web review of all people and publication cards: 151 people cards and the publication cards gained sourced sentences and links (each with its page URL). Corrections: the February 28 execution date re-attributed (the Sohu page says February 8); a diary mention moved from 毕庶澄 to 白崇禧; three citations or wordings narrowed to what the source says. Possible duplicates 周恭先/周凤岐 and 王达天/王俊 noted on the cards, not merged. 马平 and 丁云川 not searched. | `src/data/{people,publications}.ts`, `src/components/PublicationDetailView.astro` |
| 2026-12-28 | 马东林传 and 生平年表 are also listed in Series I (生平与年表) and in the archive index, marked AI 编撰 and placed after the historical records. | `src/i18n/ui.ts`, `src/components/{CollectionView,ArchiveIndexView}.astro` |
| 2026-12-28 | 马东林传: family-memory and documentary-literature passages on the same matters merged (chapters 1, 2, 4, 5, 6), each still labelled; differences between the two kept visible. | `src/data/biography.ts` |
| 2026-12-28 | Timeline: added the taking of Shanghai (Mar. 21, 1927) and Nanjing (Mar. 23–24) from Li Yunhan; 许、马 written out as 许宝驹、马叙伦. | `src/data/timeline.ts` |
| 2026-12-28 | Timeline: added December 1926, 陈仪 and 周凤岐 going over to the Northern Expedition (both dates shown: novel Dec. 11, Wikipedia Dec. 20); people page for 陈仪. | `src/data/{timeline,people}.ts` |
| 2026-12-28 | Timeline: added Feb. 23, 1927, the Zhejiang government affairs committee (10 members from the novel, p. 6); 宣中华 marked as CCP, 韩宝华’s membership marked unconfirmed. Also added earlier: 陈仪’s appointment as governor in the Oct. 1926 entry. | `src/data/timeline.ts` |
| 2026-12-28 | Timeline Feb. 23, 1927 entry compared with 马叙伦 memoir p. 103 (two unnamed Communist members; other members differ) and 李云汉; card for 王廷扬. | `src/data/{timeline,people}.ts` |
| 2026-12-28 | Timeline: added 1924 (joining the Kuomintang; novel and corridor text, no contemporary source) and the novel’s account to the 1926 CCP entry. Self-study stays in 1926, checked against the scan of the 1928 essay. | `src/data/timeline.ts` |
| 2026-12-28 | Header logo: the single character 马 replaced by the 東林館 seal (hand-drawn Han-seal strokes) in the theme colours. Drafts and scripts in `design/logo-drafts/`. | `src/components/SealLogo.astro`, `src/layouts/BaseLayout.astro`, `src/styles/global.css` |
| 2026-12-28 | Favicon: 马 replaced by a one-character 東 seal in the theme colours. | `public/favicon.svg` |
| 2026-12-28 | Biography proofread against the transcribed sources, both languages. Corrected: the March 31, 1927 strike preceded the shooting (also in the timeline); in the novel Ma pulled the rickshaw and Fan Xili was to shoot; “winter” is 1926; added the 6 dead claimed by the Federation’s side, the essay’s “a little over a year” in the Party, and the Shibao report quoted in the novel. Long sentences split and wording tightened. | `src/data/biography.ts`, `src/data/timeline.ts`, `src/i18n/ui.ts` |
| 2026-12-28 | Fonts self-hosted instead of loaded from Google (SIL OFL: Noto Serif SC, Newsreader, IBM Plex Mono), so they also load in mainland China. Chinese body text weight 500, headings 800–900. The Chinese font is split into characters in use and the rest, about 1–1.3 MB per page. | `src/fonts/`, `src/styles/fonts.css`, `scripts/split-fonts.py`, `src/styles/global.css`, `src/layouts/BaseLayout.astro` |
| 2026-12-28 | Site name in the Chinese header drawn as an image in an old-Song letterpress style (outlined from 汇文明朝体, whose file states free commercial use, and thickened). Text greys darkened for legibility. | `public/masthead.svg`, `design/logo-drafts/`, `src/layouts/BaseLayout.astro`, `src/styles/global.css` |
| 2026-12-28 | Header site name changed to traditional characters, 馬東林紀念史料館, in the same letterpress style; page text stays simplified. | `public/masthead.svg`, `design/logo-drafts/` |
| 2026-12-28 | English pages use the same 馬東林紀念史料館 header image; its alt text and the small line below give the English name, also on phones. | `src/layouts/BaseLayout.astro` |
| 2026-12-28 | MDL-MEM-001: The Army Prison (1993), p. 104, named as the earliest source seen so far for the prison poem; biography wording aligned and its introduction reworded. | `src/content/materials/{zh,en}/family-memory-ma-ping.md`, `src/data/biography.ts`, `src/i18n/ui.ts` |
| 2026-12-28 | MDL-MEM-001 speech notes: 1921–1923 activities marked as uncorroborated; the essay’s “1927” explained as Zhuo Lanfang’s view of when revolutionary work began (inference), distinct from joining the Party about 1926. | `src/content/materials/{zh,en}/family-memory-ma-ping.md` |
| 2026-12-28 | New record MDL-DOC-008: Shibao, Feb. 10, 1928, on the five executions, from the exhibition-panel photograph in the family slide deck; full transcription, partly checked against Peng Xiaoyu’s quotation. Added to biography, timeline, people (new card Shi Xuezhang), publication page and counts. | `src/content/materials/{zh,en}/1928-02-10-shibao-execution-report.md`, `src/data/`, `src/i18n/ui.ts`, `src/components/AboutView.astro` |
| 2026-12-28 | Source tags: hidden with a wrapper instead of a zero font size (some phone browsers enforce a minimum size), and every page now opens folded; the “show all” choice is no longer remembered. | `src/middleware.ts`, `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `src/components/HomeView.astro` |
| 2026-12-28 | New records MDL-DOC-009 (Shibao, Jan. 27, 1928, arrest) and MDL-DOC-010 (Shenbao, Feb. 10, 1928, executions), from scans at the Internet Archive; MDL-DOC-008 re-transcribed from the original page instead of the exhibition panel (four readings corrected). Biography, timeline, people (new card 金然; 章一定 = 章烈; 马文车 confirmed by Shibao, Apr. 3, 1927), publications (new page 《申报》) and catalogue counts updated. Full issue PDFs are not published. | `src/content/materials/{zh,en}/`, `src/data/`, `src/i18n/ui.ts`, `src/components/AboutView.astro`, `public/images/materials/` |
| 2026-12-28 | Recorded from family memory that the 坟山 in the Shibao arrest report was the hill behind the Yue Fei tomb (岳坟后山), labelled as family memory. | `src/content/materials/{zh,en}/1928-01-27-shibao-arrest-report.md`, `src/data/biography.ts` |
| 2026-12-28 | Biography chapter 1: new paragraph comparing Shibao’s “grave-hill owner” and “well-known local figure” with the 1928 essay (standing corroborated; property partly, as inference; “bankrupt” vs “ample savings” left open); chapter 5 now points to it. Matching notes in MDL-BIO-001 and MDL-DOC-009. | `src/data/biography.ts`, `src/content/materials/{zh,en}/` |
| 2026-12-28 | People page: name index by pinyin initial (English: surname) with the search box above it. Fixed search and filters: hidden cards stayed visible because `.person-card` sets `display: flex`; a global `[hidden]` rule now covers every list. Name matches come first. | `src/components/PeopleIndexView.astro`, `src/styles/global.css`, `src/i18n/ui.ts` |
| 2026-12-29 | About page: removed the maintainer-only “adding materials” section and the image-replacement note; added archive figures (records, people, publications, timeline, last update) and a note on visit counting. | `src/components/{AboutView,SiteStats}.astro`, `src/utils/site-stats.ts`, `src/styles/global.css` |
| 2026-12-29 | Visit counting with Cloudflare Web Analytics (beacon on every page; figures in the Cloudflare dashboard). | `src/layouts/BaseLayout.astro` |
| 2026-12-29 | Download buttons for the full newspaper issues on MDL-DOC-008, 009 and 010, linked to the PDFs in the GitHub repository. | `src/content/materials/{zh,en}/` |
| 2026-12-29 | Lighter pages: large scans show a reduced copy and open the full scan on zoom; pictures below the fold load only when reached. | `scripts/make-previews.py`, `public/images/materials/previews/`, `src/utils/images.ts`, `src/components/MaterialDetailView.astro`, `src/content/materials/` |
| 2026-12-29 | Fonts: 21 characters brought in by the 1928 newspaper transcriptions moved into small files (those pages loaded about 8 MB of fonts before, 1.3 MB now). The script can now be rerun without the original font slices. | `src/fonts/`, `src/styles/fonts.css`, `scripts/split-fonts.py` |
| 2026-12-29 | Catalog summaries (homepage 已录入史料总目, About, footer) now cover all 17 published records; they had left out MDL-LIT-001, MDL-MEM-001 and MDL-SITE-001/002. The build stops if the stated number is wrong. | `src/i18n/ui.ts`, `src/components/AboutView.astro`, `src/utils/site-stats.ts`, `README.md` |
| 2027-01-02 | Added **`MDL-DOC-011`** (2022 Party history office reply on the Yalan village branch), **`MDL-SITE-003`** (Zhejiang Army Prison site: marker stele and the site today) and **`MDL-PHO-001`** (reburial photographs), 20 records in all. Web copies carry no camera metadata; the originals, with GPS, stay local. Photo GPS is given as text on MDL-SITE-003 only; MDL-PHO-001 is placed at Nanshan with Ma Liecheng identified (contributor), and his people page links to it. | `src/content/materials/{zh,en}/`, `public/images/materials/`, `src/i18n/ui.ts`, `src/components/AboutView.astro`, `src/utils/images.ts`, `.gitignore` |
| 2027-01-02 | 《马东林传》 now cites and links MDL-DOC-011 (Yalan village branch, also in the timeline), MDL-SITE-003 (prison site) and MDL-PHO-001 (reburial photographs); its source summaries and the people-index origin line brought up to date. | `src/data/biography.ts`, `src/data/timeline.ts`, `src/i18n/ui.ts` |
