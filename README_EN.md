# RouterSpec

<p align="center">
  <a href="https://github.com/Sut">
    <img src="https://img.shields.io/badge/version-v0.13.24-blue.svg" alt="Version">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="License">
  </a>
</p>

<div align="center">

**[English](README_EN.md)** · **[简体中文](README.md)**

</div>

---

## About

**RouterSpec** is a professional router hardware parameter query and comparison website, providing detailed router hardware specifications for multiple routers (count and brands from `public/data/routers.json`, computed dynamically in `app/lib/data.ts`), with side-by-side comparison, quick preview, filtering, sorting, and pagination features.

> Live demo: [https://router.ewuse.com/](https://router.ewuse.com/)

---

## Features

| Feature                     | Description                                                                                          |
| --------------------------- | ---------------------------------------------------------------------------------------------------- |
| 📋 **Router List**          | Browse all routers with brand and WiFi standard filtering                                            |
| 🔍 **Detailed Specs**       | View CPU, RAM, flash, wireless chips, port configuration, antennas, protocols, dimensions and weight |
| ⚖️ **Comparison**           | Compare up to 4 routers side-by-side                                                                 |
| ⭐ **User Reviews**         | Rate and review routers                                                                              |
| 👁️ **Quick View**           | Modal preview of router core specs                                                                   |
| 🔎 **Search**               | Searchable filter dropdowns                                                                          |
| 🌐 **Internationalization** | Simplified Chinese, Traditional Chinese and English                                                  |
| 📱 **Responsive Design**    | Adapts to desktop and mobile                                                                         |

---

## Supported Brands

<div align="center">

|   ASUS   |   H3C    |  Honor   | Huawei | Linksys |
| :------: | :------: | :------: | :----: | :-----: |
| Mercusys | MikroTik | Netgear  | Redmi  | Ruijie  |
| TP-Link  |  Tenda   | Ubiquiti | Xiaomi |   ZTE   |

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
│   ├── prototypes.html           # High-fidelity interactive prototype
│   ├── README.md                 # Prototype guide
│   ├── design-system.md           # Design system spec
│   ├── component-library.md       # Component library spec
│   └── interaction-standards.md   # Interaction standards
└── public/                       # Static assets
    ├── data/routers.json         # Router data
    └── images/                   # Image assets
```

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
