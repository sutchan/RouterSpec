<div align="center">
<img width="1200" height="475" alt="RouterSpec Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# RouterSpec - Router Hardware Specs Database

A professional router hardware parameter query and comparison website, providing detailed router hardware specifications for 83 routers across 15 brands, with side-by-side comparison, quick preview, filtering, sorting, and pagination features.

[English](README.md) | [简体中文](README_CN.md)

## Features

- 📋 **Router List**: Browse all routers with brand and WiFi standard filtering
- 🔍 **Detailed Specs**: View CPU, RAM, flash, wireless chips, port configuration, antennas, protocols, dimensions and weight
- ⚖️ **Comparison**: Compare up to 4 routers side-by-side
- ⭐ **User Reviews**: Rate and review routers
- 👁️ **Quick View**: Modal preview of router core specs
- 🔎 **Search**: Searchable filter dropdowns
- 🌐 **Internationalization**: English and Simplified Chinese support
- 📱 **Responsive Design**: Adapts to desktop and mobile

## Quick Start

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Run development server:
   `npm run dev`
3. Build for production:
   `npm run build`

## Tech Stack

- **Framework**: Next.js 15.4.9 (App Router)
- **Styling**: Tailwind CSS 4.1.11
- **Icons**: Lucide React 0.553.0
- **Data**: Local JSON data (83 routers, 15 brands)
- **Storage**: LocalStorage (reviews & comparison lists)
- **Animation**: Motion 12.23.24
- **Utils**: clsx, tailwind-merge, class-variance-authority

## Project Structure

```
app/             # Next.js App Router pages
components/     # React components
lib/             # Utils, data, types, constants
  ├── types/    # TypeScript type definitions
  └── i18n/     # Internationalization modules
context/         # React Context (comparison, translation)
hooks/           # Custom React hooks
openspec/        # Project documentation
public/          # Static assets
```

## Supported Brands

ASUS, H3C, Honor, Huawei, Linksys, Mercusys, MikroTik, Netgear, Redmi, Ruijie, TP-Link, Tenda, Ubiquiti, Xiaomi, ZTE

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
