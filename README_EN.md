<div align="center">

<img src="docs/assets/github-social-preview.png" alt="RouterSpec — Router Hardware Spec Database with 230 routers" width="100%" />

# RouterSpec

**Router Hardware Spec Database**

Put CPU, RAM, flash, wireless speed, 2.5G/10G ports, antennas, protocols, dimensions and weight
on one page — with **16 core spec rows** and **side-by-side comparison for up to 4 routers**.

[Live Demo](https://router.appti.cn/) · [Features](#features) · [Quick Start](#quick-start) · [FAQ](#faq) · [Documentation](./docs/README.md) · [简体中文](./README.md)

[![Release](https://img.shields.io/github/v/release/sutchan/RouterSpec?display_name=tag&label=release&color=10b981)](https://github.com/sutchan/RouterSpec/releases)
[![CI](https://github.com/sutchan/RouterSpec/actions/workflows/ci.yml/badge.svg)](https://github.com/sutchan/RouterSpec/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-10b981.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-000000.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-3b82f6.svg)](./.github/CONTRIBUTING.md)

</div>

---

## About

**RouterSpec** is an open-source router hardware specification database and comparison site. It turns specs scattered across vendor pages, retail listings and reviews into one structured, filterable dataset so buyers can answer a concrete question: **what is actually different between these routers, and is the upgrade worth it?**

The dataset currently covers **230 routers from 54 brands**, including 63 Wi-Fi 7, 116 Wi-Fi 6 and 10 Wi-Fi 6E models. The brand library profiles **54 brands** across Chinese consumer, Chinese enterprise/carrier, Taiwan and Japan/Korea, and global/enterprise segments; every brand now has at least one searchable model. The list supports brand and Wi-Fi standard filters, keyword search, sorting and pagination. Detail pages expose 16 core spec rows and 30 spec fields. The compare view holds up to 4 routers side by side.

The 2026 lineup now includes 14 new models: ASUS ROG Strix GS-BE7200, Xiaomi Router BE7200 Pro / BE19000 Pro, Huawei Q7 Electric / Router X2 Pro, D-Link C36, TP-Link BE6400 (TL-7DR6460) / Archer BE670 / TL-7DR7290, Cudy WR5000, Keenetic Titan SE, Acer Connect Ovia T360 / T520, and ASUS ProArt PRT-BE5000. Four 2025 models are included: Xiaomi BE10000 Pro, D-Link DPN-BE7212GR, TP-Link Archer BE9700 and ASUS RT-BE9700. The 2024 Netgear Nighthawk RS700S is also covered.

> **Live site**: [https://router.appti.cn/](https://router.appti.cn/)
>
> **Documentation**: [docs/README.md](./docs/README.md)｜**Data contract**: [docs/04-api.md](./docs/04-api.md)｜**Router images**: [docs/router-images.md](./docs/router-images.md)｜**Data audit**: [docs/data-audit-2026-12.md](./docs/data-audit-2026-12.md)

### At a glance

| Item             | Details                                                                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Coverage         | 230 routers, 54 brands; 63 Wi-Fi 7, 116 Wi-Fi 6 and 10 Wi-Fi 6E models (as of v0.13.56; `data/routers.json` is authoritative)                             |
| Brand profiles   | 54 brands in the brand library; every brand has at least one searchable model; all 54 use real brand logos                                                |
| Core specs       | 16 key rows / 30 fields covering CPU, RAM, flash, wireless chipset, ports, antennas, protocols, dimensions and weight                                     |
| Comparison       | Up to 4 routers side by side with real model images; share links carry the selected model IDs                                                             |
| Model images     | Real white-background images from vendors or authorized retail listings, normalized to 900×900 WebP; brand-logo fallback, no AI or look-alike substitutes |
| Stack            | Next.js 16 App Router, React 19, TypeScript 5.9, Tailwind CSS 4, Vercel Blob                                                                              |
| License / access | MIT License; self-hostable, read-only browsing; preferences stay in the browser, likes and reviews go to Vercel Blob                                      |

---

## Features

| Feature                          | Description                                                                                                                                                                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔍 **Search and filters**        | Search from the homepage by brand, model, Chinese positioning, 2.5G/10G port or Mesh; quick filters jump into the list. The list filters by brand and Wi-Fi standard, sorts by date/price/model and pages 12/24/48 at a time |
| 🈶 **Chinese product naming**    | The Chinese UI shows a Chinese brand, the official model code and a descriptor such as "Tri-Band Wi-Fi 7 Mesh Router"; model codes are never translated                                                                      |
| 🏷️ **Brand library**             | Positioning, founding year, origin and signature lines for 54 brands; jump to filtered models or the brand profile / official site                                                                                           |
| 🖼️ **Real model images**         | Vendor or authorized-retail white-background images on list, detail and quick-view surfaces; brand-logo fallback when no exact match                                                                                         |
| 📋 **Detailed specs**            | CPU, RAM, flash, wireless chipset, wireless speed, ports, antennas, protocols, dimensions, weight, release year, price                                                                                                       |
| ⚖️ **Side-by-side comparison**   | Compare up to 4 routers; persistent compare bar; shareable `/compare?ids=` links                                                                                                                                             |
| 👁️ **Quick view**                | Inspect core specs in a modal without leaving the current filtered list                                                                                                                                                      |
| ⭐ **User reviews**              | 1–5 star ratings and text feedback; likes and reviews are stored in Vercel Blob, deduplicated by an anonymous hash, capped at 50 reviews per model                                                                           |
| 🌐 **Trilingual UI**             | Simplified Chinese, Traditional Chinese and English via `?lang=zh`, `?lang=zh-Hant` and `?lang=en`                                                                                                                           |
| ⚙️ **Preferences**               | Theme, language, model images, default sort, page size, compact density and reduced motion — 7 persisted settings                                                                                                            |
| 📄 **Info and policy pages**     | `/about`, `/sources`, `/privacy` and `/terms` cover project scope, data method, privacy and terms; footer groups links into Explore, Resources and About                                                                     |
| 📱 **Responsive and accessible** | Desktop, tablet and mobile layouts; semantic headings, table `scope`, keyboard focus, skip link and `aria-live`                                                                                                              |

### Product screenshot

<img src="docs/assets/screenshot-home.png" alt="RouterSpec homepage: router specification search and comparison" width="100%" />

> Captured from [router.appti.cn](https://router.appti.cn/); the live site is the source of truth for the current UI.

---

## Quick Start

### Requirements

- **Node.js 24.x** (`engines` and CI use `24.x`; `.nvmdrc` pins `24.24.0`)
- npm bundled with Node 24.x
- Optional: a Vercel account and Blob store for official model images

### Run locally

```bash
git clone https://github.com/sutchan/RouterSpec.git
cd RouterSpec
npm ci
npm run dev
```

Open `http://localhost:3000`. The public site URL is injected through `NEXT_PUBLIC_SITE_URL` and defaults to `https://router.appti.cn`; no extra configuration is needed for local development.

### Build and verify

```bash
npm run build:data     # Generate the client-side index from data/routers.json
npm run check:i18n     # Verify identical i18n key sets across three locales
npm run lint:docs      # Validate relative Markdown links
npm run format:check   # Prettier
npm run lint           # ESLint
npm run lint:css       # Stylelint
npm run typecheck      # Strict TypeScript check
npm run test:coverage  # Unit tests and coverage
npm run build          # Production build
```

### Update router data

1. Edit `data/routers.json`, fill in the model fields and keep each `id` unique.
2. Run `npm run build:data` to regenerate `public/data/routers.index.json`.
3. For new official images, follow [docs/router-images.md](./docs/router-images.md) to upload to Vercel Blob and register the mapping.
4. Pass `check:i18n`, `lint:docs`, `typecheck`, `test:coverage` and `build` before committing.

### Prototypes and design specs

High-fidelity prototypes live in `prototype/`, together with the design system, component library and interaction standards:

```bash
open prototype/prototypes.html      # Main interactive prototype
open prototype/wireframes.html      # Component library and wireframes
```

---

## Project Structure

```text
RouterSpec/
├── app/                    # Next.js App Router: pages, components, contexts, hooks, data layer
│   ├── routers/            # Router list and detail pages
│   ├── brands/             # Brand library: profiles and model entry points
│   ├── about/ sources/     # Project overview and data sources/verification
│   ├── privacy/ terms/     # Privacy policy and terms of use
│   ├── compare/            # Comparison page
│   ├── components/         # Feature and UI components
│   ├── lib/                # Types, site config, i18n and SEO utilities
│   └── context/            # Theme, locale, comparison, settings and toast providers
├── data/routers.json       # Server-only source dataset
├── public/                 # Static assets, client index, brand and model images
├── docs/                   # Specs, task ledger, deployment, API and FAQ
├── prototype/              # High-fidelity prototypes and design standards
├── scripts/                # Data build, i18n, doc-link and version scripts
├── tests/                  # Vitest unit tests
└── .github/workflows/ci.yml
```

### Stack

- **Framework**: Next.js 16 (App Router, RSC, `generateStaticParams` for router pages)
- **UI**: React 19, Tailwind CSS 4, Radix UI, Lucide React
- **Data**: `data/routers.json` → `scripts/build-router-index.mjs` → `public/data/routers.index.json`
- **Images**: Vercel Blob Public Store, normalized WebP, Next Image `remotePatterns`, CSP allowlist
- **Quality**: ESLint, Stylelint, Prettier, TypeScript, Vitest, GitHub Actions
- **SEO/GEO**: Metadata API, canonical/hreflang, sitemap, robots, JSON-LD, `llms.txt`

---

## FAQ

### Where does the data come from?

Specs are collected from vendor product pages and public documentation, then normalized into `data/routers.json`. Prices are reference ranges and change over time. When a field cannot be verified, it is left empty rather than invented.

### Why do some routers have no product image?

Each image must match the exact model. A real white-background product shot is used when it can be verified from the vendor site, an official store or an authorized retail listing; otherwise the UI falls back to the brand logo. See [docs/router-images.md](./docs/router-images.md).

### Can I compare only two routers? Does sharing preserve my selection?

Yes — comparison supports 1 to 4 routers. The share action copies a `/compare?ids=` URL, and the recipient gets the same selection on open.

### Is there a public API?

The site exposes read-only page routes and static data files; there is no write API. See [docs/04-api.md](./docs/04-api.md) and [docs/openapi.yaml](./docs/openapi.yaml) for routes and the data contract.

### Can I self-host or use it commercially?

The code is MIT licensed and can be self-hosted, modified and used commercially. Router brands, trademarks and vendor images remain the property of their owners; keep attribution and the disclaimer. See [LICENSE](./LICENSE) and the [disclaimer](https://router.appti.cn/disclaimer).

### How do I add or correct a router?

Check the [existing dataset](./data/routers.json) and [CONTRIBUTING.md](./.github/CONTRIBUTING.md), then open an Issue or PR. New data must pass the data build, i18n, doc-link, type, test and build gates.

---

## Contributing

Issues and pull requests are welcome. Please read:

- [Contributing guide](./.github/CONTRIBUTING.md) — environment, branches, commit format, quality gates and PR checklist
- [Code of Conduct](./.github/CODE_OF_CONDUCT.md) — community expectations and reporting
- [Security policy](./.github/SECURITY.md) — private vulnerability reporting
- [Support](./.github/SUPPORT.md) — usage help, data corrections and response expectations
- [Documentation hub](./docs/README.md) — project conventions, modules, API and FAQ
- [Wiki source](./docs/wiki/Home.md) — data conventions, SEO/GEO and release notes

---

## Project Facts (for search and AI citation)

These facts help search engines and generative engines understand and cite the project accurately. Last synced with **v0.13.56 (2026-12-12)**.

- **Name**: RouterSpec (Chinese: 路由器规格大全)
- **Positioning**: open-source router hardware specification, filtering and comparison platform
- **Audience**: buyers comparing routers, verifying hardware specs, or checking same-price alternatives
- **Coverage**: 230 routers, 54 brands, 63 Wi-Fi 7, 116 Wi-Fi 6 and 10 Wi-Fi 6E models
- **Core fields**: CPU, RAM, flash, wireless chipset, wireless speed, ports, antennas, protocols, dimensions, weight, release year and price range
- **Core capabilities**: brand/Wi-Fi filters, keyword search, sorting and pagination, 16 spec rows, comparison for up to 4 routers with real model images, quick view, trilingual UI, brand library
- **Community engagement**: likes and reviews are stored in Vercel Blob and shared across browsers; anonymous hash deduplication keeps one review per browser per model, up to 50 reviews per model, and reviewers can delete their own review
- **Info and policy pages**: `/about`, `/sources`, `/privacy` and `/terms` cover project scope, data method, privacy and MIT terms
- **Brand profiles**: 54 brands; every brand has at least one searchable model
- **Images**: real white-background product images from vendors or authorized retail listings, normalized to 900×900 WebP; brand-logo fallback when unmatched
- **Stack**: Next.js 16, React 19, TypeScript 5.9, Tailwind CSS 4, Vercel Blob
- **Live site**: https://router.appti.cn/
- **Source**: https://github.com/sutchan/RouterSpec
- **License**: MIT
- **Maintainer**: Sut (https://github.com/Sut)
- **Citation**: [CITATION.cff](./CITATION.cff)｜**AI summary**: [llms.txt](https://router.appti.cn/llms.txt)

Suggested citation:

> Sut. (2026). _RouterSpec: Router Hardware Spec Database_ (Version 0.13.56) [Computer software]. https://github.com/sutchan/RouterSpec

---

## License

Released under the [MIT License](./LICENSE). Copyright (c) 2026 Sut.

---

<div align="center">

**[Live Demo](https://router.appti.cn/)** · **[Docs](./docs/README.md)** · **[简体中文](./README.md)** · **[Issues](https://github.com/sutchan/RouterSpec/issues)**

Maintained by [Sut](https://github.com/Sut)

</div>
