# RouterSpec

<p align="center">
  <a href="https://github.com/Sut/*/releases">
    <img src="https://img.shields.io/badge/version-v0.13.11-blue.svg" alt="Version">
  </a>
  <a href="https://github.com/Sut/*/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  </a>
  <a href="https://nextjs.org/">
    <img src="https://img.shields.io/badge/Next.js-15.4-black.svg" alt="Next.js">
  </a>
  <a href="https://tailwindcss.com/">
    <img src="https://img.shields.io/badge/Tailwind-4.1-38B2AC.svg" alt="Tailwind CSS">
  </a>
</p>

<div align="center">

**[English](README_EN.md)** · **[简体中文](README.md)**

</div>

---

## About

**RouterSpec** is a professional router hardware parameter query and comparison website, providing detailed router hardware specifications for multiple routers (count and brands from `public/data/routers.json`, computed dynamically in `app/lib/data.ts`), with side-by-side comparison, quick preview, filtering, sorting, and pagination features.

---

## Features

| Feature | Description |
|---------|-------------|
| 📋 **Router List** | Browse all routers with brand and WiFi standard filtering |
| 🔍 **Detailed Specs** | View CPU, RAM, flash, wireless chips, port configuration, antennas, protocols, dimensions and weight |
| ⚖️ **Comparison** | Compare up to 4 routers side-by-side |
| ⭐ **User Reviews** | Rate and review routers |
| 👁️ **Quick View** | Modal preview of router core specs |
| 🔎 **Search** | Searchable filter dropdowns |
| 🌐 **Internationalization** | English and Simplified Chinese support |
| 📱 **Responsive Design** | Adapts to desktop and mobile |

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/Sut/routerspec.git
cd routerspec

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 15.4.9 (App Router) |
| **Styling** | Tailwind CSS 4.1.11 |
| **Icons** | Lucide React 0.553.0 |
| **Animation** | Motion 12.23.24 |
| **Data** | Local JSON (router count and brands computed dynamically in `app/lib/data.ts`) |
| **Storage** | LocalStorage (reviews & comparison) |
| **Utils** | clsx, tailwind-merge, class-variance-authority |

---

## Supported Brands

<div align="center">

| ASUS | H3C | Honor | Huawei | Linksys |
|:----:|:---:|:-----:|:------:|:-------:|
| Mercusys | MikroTik | Netgear | Redmi | Ruijie |
| TP-Link | Tenda | Ubiquiti | Xiaomi | ZTE |

</div>

---

## Project Structure

```
/workspace/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx             # 404 page
│   ├── routers/                  # Router pages
│   │   ├── page.tsx             # Router list
│   │   └── [id]/page.tsx        # Router detail
│   ├── compare/page.tsx          # Compare page
│   ├── usage/page.tsx            # Usage guide
│   └── disclaimer/page.tsx       # Disclaimer
├── components/                   # React components
│   ├── header.tsx                # Navigation header
│   ├── footer.tsx                # Footer
│   ├── router-card.tsx           # Router card
│   ├── filter-dropdown.tsx       # Filter dropdown
│   ├── sort-dropdown.tsx         # Sort dropdown
│   ├── quick-view-modal.tsx       # Quick view modal
│   ├── spec-table.tsx            # Spec table
│   ├── reviews.tsx               # User reviews
│   ├── comparison-bar.tsx         # Comparison bar
│   ├── share-button.tsx           # Share button
│   ├── language-switcher.tsx      # Language switcher
│   ├── theme-switcher.tsx         # Theme switcher
│   ├── pagination.tsx             # Pagination
│   └── error-boundary.tsx        # Error boundary
├── context/                      # React Context
│   ├── comparison-context.tsx     # Comparison state
│   ├── translation-context.tsx   # i18n state
│   ├── theme-context.tsx          # Theme state
│   └── toast-context.tsx          # Toast state
├── hooks/                        # Custom hooks
│   ├── use-click-outside.ts       # Click outside detection
│   └── use-share.ts               # Share functionality
├── lib/                          # Utilities
│   ├── data.ts                    # Router data loader
│   ├── translations.ts            # Translations
│   ├── constants.ts               # App constants
│   ├── storage.ts                 # LocalStorage abstraction
│   ├── router-images.ts           # Image path mapping
│   └── types/                     # TypeScript types
│       └── router.ts              # Router types
├── openspec/                      # OpenSpec documentation
│   ├── project.md                 # Project conventions
│   ├── AGENTS.md                  # AI agent notes
│   └── specs/                    # Feature specs
├── prototype/                    # Design assets
│   ├── prototype.html            # High-fidelity prototype
│   ├── README.md                 # Prototype guide
│   ├── design-system.md           # Design system spec
│   ├── component-library.md       # Component library spec
│   └── interaction-standards.md   # Interaction standards
└── public/                       # Static assets
    ├── data/routers.json         # Router data
    └── images/                   # Image assets
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run clean` | Clean build cache |

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## License

This project is licensed under the MIT License.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Sut">Sut</a>
</p>
