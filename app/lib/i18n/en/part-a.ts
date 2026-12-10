// Filename: app/lib/i18n/en/part-a.ts
// Version: v0.13.37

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
      'Professional router hardware database. Query CPU, RAM, wireless chip solutions, compare all aspects, help you choose the best router.',
    browse: 'Browse Database',
    startCompare: 'Start Comparing',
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
    title: 'Featured Routers',
    subtitle: 'Currently most popular high-performance routers',
    viewAll: 'View All',
  },
  brandShowcase: {
    title: 'Browse by Brand',
    subtitle: 'Covering major router vendors, click to jump to a brand',
    viewAll: 'View all brands',
    brandCount: '{count} brands with model data',
    count: '{count} models',
  },
  stats: {
    routers: 'Routers',
    brands: 'Brands',
    params: 'Specs',
    online: 'Online',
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
