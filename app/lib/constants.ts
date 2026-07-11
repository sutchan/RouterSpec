// Filename: lib/constants.ts
// Version: v0.11.0

export const APP_NAME = 'RouterSpec';
export const APP_VERSION = '0.11.0';

export const ROUTER_LIST_PAGE_SIZE = 12;
export const MAX_COMPARE_COUNT = 4;

// Storage key prefix to prevent collisions in shared domain environments
export const STORAGE_PREFIX = 'routerspec_';

export const LOCAL_STORAGE_KEYS = {
  COMPARISON_ROUTERS: `${STORAGE_PREFIX}comparison_routers`,
  LOCALE: `${STORAGE_PREFIX}locale`,
  REVIEWS_PREFIX: `${STORAGE_PREFIX}reviews_`,
  THEME: `${STORAGE_PREFIX}theme`,
} as const;

export const SEARCH_DEBOUNCE_MS = 300;

export const MOBILE_BREAKPOINT = 768;

export const WIFI_STANDARDS = ['WiFi 7', 'WiFi 7 BE', 'WiFi 6E', 'WiFi 6', 'WiFi 6+', 'WiFi 5'] as const;

export const ROUTER_BRANDS = [
  'ASUS',
  'Aruba',
  'Belkin',
  'D-Link',
  'Eero',
  'Google',
  'H3C',
  'Honor',
  'Huawei',
  'Linksys',
  'Mercusys',
  'MikroTik',
  'Netcomm',
  'Netgear',
  'Phicomm',
  'Redmi',
  'Ruijie',
  'Synology',
  'TOTOLINK',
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
