// Filename: app/lib/i18n/en/part-a.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// en 语言包第 1 部分，按命名空间拆分以控制单文件行数
export const enPartA: NestedTranslations = {
  nav: {
    home: 'Home',
    mobileNav: 'Main navigation',
    allRouters: 'All Routers',
    brands: 'Brands',
    compare: 'Compare',
    usage: 'Usage',
    disclaimer: 'Disclaimer',
  },
  lang: {
    en: 'English',
    zh: '中文',
    zhHant: 'Traditional Chinese',
  },
  hero: {
    badge: '{count} routers supported, covering {brands} brands',
    title: 'Router Specs, Search & Comparison',
    subtitle:
      'A focused router hardware database. Search a brand or model, check CPU, RAM, wireless speed and 2.5G/10G ports, then decide what is worth buying.',
    browse: 'Browse Database',
    startCompare: 'Start Comparing',
    searchPlaceholder: 'Search brand, model, 2.5G or 10G ports',
    searchButton: 'Search',
    quickLabel: 'Popular filters',
  },
  feature: {
    hardware: {
      title: 'Hardcore Specs',
      desc: 'Deep dive into processor architecture, core frequency, memory size and flash type.',
    },
    wireless: {
      title: 'Wireless Specs',
      desc: 'WiFi 6/6E/7 standard comparison, MIMO configuration and wireless rate details.',
    },
    compare: {
      title: 'Performance Comparison',
      desc: 'Multi-device side-by-side comparison, pros and cons at a glance, no more choice paralysis.',
    },
  },
  featured: {
    title: 'New in 2026',
    subtitle: 'The latest 2026 Wi-Fi 7 models, covering four brands',
    viewAll: 'View All',
  },
  brandShowcase: {
    title: 'Featured Brands',
    subtitle: 'Top brands by model count; open the full brand library for all profiles',
    viewAll: 'View all brands',
    brandCount: '{count} brands with model data',
    count: '{count} models',
  },
  stats: {
    routers: 'Routers',
    brands: 'Brands',
    wifi7: 'Wi-Fi 7',
    images: 'Vendor images',
    updated: 'Data updated {date}',
  },
  scenarios: {
    label: 'Shop by use case',
    title: 'Start from the need, not the spec sheet',
    subtitle: 'Set your budget and scenario first, then check CPU, wireless speed and ports.',
    wifi7: {
      title: 'Wi-Fi 7 flagships',
      desc: 'BE models with 10G/2.5G ports and MLO',
      cta: 'View {count}',
    },
    multigig: {
      title: '2.5G entry point',
      desc: 'AX / BE models with a 2.5G port',
      cta: 'Filter {count}',
    },
    mesh: {
      title: 'Mesh coverage',
      desc: 'Large homes, duplexes and multi-floor layouts',
      cta: 'Find {count}',
    },
    value: {
      title: 'Wi-Fi 6 value',
      desc: 'Mature standard for gigabit broadband and tighter budgets',
      cta: 'View {count}',
    },
  },
  compareTeaser: {
    label: 'Key differences',
    title: 'Compare the four specs that matter first',
    subtitle: 'Two 2026 models show CPU, wireless speed, port and price gaps at a glance.',
    cta: 'Compare these two',
    hint: 'Compare up to 4 models',
  },
  faq: {
    label: 'Data notes',
    title: 'About RouterSpec',
    updated: 'Last updated: {date}',
    q1: 'What is RouterSpec?',
    a1: 'RouterSpec is an open-source router hardware database and comparison platform covering {routers} models from {brands} brands, including Wi-Fi 7/6E/6/5 and wired enterprise gateways.',
    q2: 'Where does the data come from?',
    a2: 'Vendor product pages, official spec sheets, official stores and authorized retail listings come first. Unverifiable values are labeled as not published; we do not use AI-generated or lookalike product images.',
    q3: 'How often is it updated?',
    a3: 'Continuously as new products launch and audits complete. The latest update was {date}, syncing new models, corrected specs and a rebuilt index.',
    q4: 'How many routers can I compare?',
    a4: 'Up to four models side by side, with a shareable link containing router IDs and highlighted differences.',
    sources: 'View data sources',
    usage: 'Usage guide',
  },
  whyChoose: {
    title: 'Why Choose RouterSpec?',
    subtitle:
      'We provide the most comprehensive router spec data to help you make informed purchasing decisions.',
  },
  list: {
    title: 'Router Directory: WiFi 7 / WiFi 6 Specs',
    search: 'Search brand or model...',
    filter: 'Filter',
    clearFilters: 'Clear Filters',
    sort: 'Sort',
    noResults: 'No routers found',
    noResultsHint: 'Try adjusting search terms or filter conditions',
    clearAll: 'Clear All Filters',
    brand: 'Brand',
    allBrands: 'All Brands',
    all: 'All',
    wifiStandard: 'WiFi Standard',
    page: 'Page',
    prevPage: 'Previous page',
    nextPage: 'Next page',
    of: 'of',
    totalPages: 'pages',
    intro:
      'RouterSpec covers {routers} routers from {brands} brands, including {wifi7} WiFi 7 and {wifi6} WiFi 6 models. Filter by brand, wireless standard or model, then check CPU, RAM, flash, wireless speed and 2.5G/10G ports.',
    resultCount: '{count} routers, filter by brand or WiFi standard',
    showing: 'Showing {start} - {end} of {total} results',
  },
  sort: {
    date: 'Release Date',
    price: 'Price',
    model: 'Model',
    asc: 'Ascending',
    desc: 'Descending',
  },
  card: {
    viewDetails: 'View Details',
    addToCompare: 'Add to Compare',
    removeFromCompare: 'Remove from Compare',
    quickView: 'Quick View',
  },
  modal: {
    viewFullDetails: 'View Full Details',
    close: 'Close',
  },
  detail: {
    backToList: 'Back to List',
    buyNow: 'Buy Now',
    share: 'Share',
    specs: 'Detailed Specs',
    reviews: 'User Reviews',
    statusActive: 'Active',
    statusDiscontinued: 'Discontinued',
    officialSite: 'Official Site',
  },
};
