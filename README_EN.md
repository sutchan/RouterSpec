# RouterSpec

<p align="center">
  <a href="https://github.com/Sut">
    <img src="https://img.shields.io/badge/version-v0.13.32-blue.svg" alt="Version">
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

**RouterSpec** is a professional router hardware parameter query and comparison website, providing 16 core specification rows per router (model and brand counts are computed from `data/routers.json` in `app/lib/data.ts`), with side-by-side comparison, quick preview, filtering, sorting, and pagination features.

> Live demo: [https://router.appti.cn/](https://router.appti.cn/)
>
> Full documentation: [docs/README.md](./docs/README.md)

---

## Features

| Feature                     | Description                                                                                           |
| --------------------------- | ----------------------------------------------------------------------------------------------------- |
| 📋 **Router List**          | Browse all routers with brand and WiFi standard filtering                                             |
| 🖼️ **Official Images**      | White-background model images from vendor sites, with brand-image fallback; three-column desktop grid |
| 🔍 **Detailed Specs**       | View CPU, RAM, flash, wireless chips, port configuration, antennas, protocols, dimensions and weight  |
| ⚖️ **Comparison**           | Compare up to 4 routers side-by-side                                                                  |
| ⭐ **User Reviews**         | Rate and review routers                                                                               |
| 👁️ **Quick View**           | Modal preview of router core specs                                                                    |
| 🔎 **Search**               | Debounced keyword search across name, model and brand                                                 |
| 🌐 **Internationalization** | Simplified Chinese, Traditional Chinese and English                                                   |
| 📱 **Responsive Design**    | Adapts to desktop and mobile                                                                          |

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
/（repo root）
├── app/                          # Next.js App Router application
│   ├── layout.tsx                # Root layout (providers, header/footer, JSON-LD)
│   ├── page.tsx                  # Homepage
│   ├── not-found.tsx             # 404 page
│   ├── compare/                  # Compare page
│   ├── routers/                  # Router list & detail pages
│   ├── usage/  disclaimer/       # Usage guide / disclaimer pages
│   ├── components/               # Feature components (incl. home/, settings/, ui/)
│   ├── context/                  # 5 React contexts (theme/i18n/comparison/settings/toast)
│   ├── hooks/                    # use-click-outside / use-share / use-stored-state
│   └── lib/                      # Data layer & utilities (data.ts = server-only, summaries.ts = client index)
├── docs/                         # Project docs (formerly openspec/)
│   ├── project.md                # Project conventions
│   ├── AGENTS.md                 # AI agent guide
│   ├── specs/                    # 19 feature specs
│   └── tasks.md / tasks-done.md  # Task tracking
├── data/                         # Full router dataset (server-only source)
├── prototype/                    # Design specs & high-fidelity prototypes
├── public/                       # Static assets (client index, images, icons)
├── scripts/                      # update-version.js / check-i18n.mjs / check-doc-links.mjs / build-router-index.mjs
├── tests/                        # Vitest unit tests
└── .github/workflows/ci.yml      # CI quality gates
```

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for branches, commit messages and quality gates.

---

## License

This project is licensed under the MIT License.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Sut">Sut</a>
</p>
