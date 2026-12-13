// Filename: app/lib/i18n/en/part-d.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 语言包第 4 部分：品牌库、404、主题、无障碍与错误页
export const enPartD: NestedTranslations = {
  brandDirectory: {
    eyebrow: 'Brand Library',
    title: 'Router Brand Guide',
    subtitle:
      'Compare the positioning, history and signature lines of {brands} router brands to find the vendor that fits your network.',
    intro:
      '{inData} brands have {routers} routers with searchable specs. Another {watchlist} brands are profiled while their models are being verified against official sources.',
    indexLabel: 'Brand Index',
    statBrands: 'Brand profiles',
    statInData: 'Brands with models',
    statRouters: 'Routers in library',
    sectionInData: 'Brands with data',
    sectionInDataDesc:
      'These brands already have searchable, comparable router specs. Open a card to jump to its filtered results.',
    sectionWatchlist: 'Brands in progress',
    sectionWatchlistDesc:
      'Profiles are ready, but models are not yet in the spec library. Open the brand profile for its background and official channel.',
    modelCount: '{count} routers in library',
    pending: 'Models being verified',
    viewModels: 'View models',
    viewProfile: 'View brand profile',
    officialSite: 'Official site',
    founded: 'Founded {year}',
    foundedUnknown: 'Founding year unverified',
    originLabel: 'Origin',
    origin: {
      cn: 'China',
      tw: 'Taiwan, China',
      hk: 'Hong Kong, China',
      us: 'United States',
      lv: 'Latvia',
      de: 'Germany',
      jp: 'Japan',
      kr: 'South Korea',
    },
    note: 'Brand profiles are compiled from public sources. Products and trademarks belong to their owners; always verify specs on the official site.',
    ctaTitle: 'Keep exploring',
    ctaDesc: 'Filter routers by brand, or line up your shortlist on the compare page.',
  },
  notFound: {
    title: '404 - Page Not Found',
    message: 'Sorry, the page you are looking for does not exist or has been removed.',
    backHome: 'Back to Home',
    backToList: 'Back to List',
    routerNotFound: 'Router Not Found',
  },
  theme: {
    dark: 'Dark Mode',
    light: 'Light Mode',
    switchToDark: 'Switch to Dark Mode',
    switchToLight: 'Switch to Light Mode',
  },
  a11y: {
    skipToContent: 'Skip to content',
    searchRouters: 'Search routers',
    toggleMenu: 'Toggle menu',
    mobileNavigation: 'Mobile navigation',
    mainNavigation: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    routerList: 'Router list',
    clearSearch: 'Clear search',
    toggleSortOrder: 'Toggle sort order',
    notifications: 'Notifications',
  },
  error: {
    title: 'Something went wrong',
    storage: 'Could not save preferences. Check browser storage settings.',
    message: 'An unexpected error occurred. Please try again.',
    reload: 'Reload Page',
    retry: 'Retry',
    backHome: 'Back to Home',
  },
};
