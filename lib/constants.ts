// Filename: lib/constants.ts
// Version: v0.8.0

export const APP_NAME = 'RouterSpec';
export const APP_VERSION = '0.8.0';

export const ROUTER_LIST_PAGE_SIZE = 12;
export const MAX_COMPARE_COUNT = 4;

export const LOCAL_STORAGE_KEYS = {
  COMPARISON_ROUTERS: 'comparison_routers',
  LOCALE: 'locale',
  REVIEWS_PREFIX: 'reviews_',
  THEME: 'theme',
} as const;

export const SEARCH_DEBOUNCE_MS = 300;

export const MOBILE_BREAKPOINT = 768;

export const WIFI_STANDARDS = ['WiFi 7', 'WiFi 7 BE', 'WiFi 6E', 'WiFi 6', 'WiFi 6+', 'WiFi 5'] as const;

export const ROUTER_BRANDS = [
  'ASUS',
  'H3C',
  'Honor',
  'Huawei',
  'Linksys',
  'Mercusys',
  'MikroTik',
  'Netgear',
  'Redmi',
  'Ruijie',
  'TP-Link',
  'Tenda',
  'Ubiquiti',
  'Xiaomi',
  'ZTE',
] as const;

export const SORT_OPTIONS = {
  DATE: 'date',
  PRICE: 'price',
  MODEL: 'model',
} as const;

export const SORT_ORDERS = {
  ASC: 'asc',
  DESC: 'desc',
} as const;
