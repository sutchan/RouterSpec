// Filename: app/lib/constants.ts
// Version: v0.13.24

export const APP_NAME = 'RouterSpec';
// 版本号以 package.json 为权威源；此值仅供构建期 env 缺失时兜底
export const APP_VERSION = '0.13.24';

export const ROUTER_LIST_PAGE_SIZE = 12;
export const MAX_COMPARE_COUNT = 4;
export const SEARCH_DEBOUNCE_MS = 300;

// 存储键统一前缀，避免同域多应用冲突
export const STORAGE_PREFIX = 'routerspec_';

export const LOCAL_STORAGE_KEYS = {
  COMPARISON_ROUTERS: `${STORAGE_PREFIX}comparison_routers`,
  LOCALE: `${STORAGE_PREFIX}locale`,
  REVIEWS_PREFIX: `${STORAGE_PREFIX}reviews_`,
  THEME: `${STORAGE_PREFIX}theme`,
  SETTINGS: `${STORAGE_PREFIX}settings`,
} as const;

export const WIFI_STANDARDS = ['WiFi 7', 'WiFi 6E', 'WiFi 6', 'WiFi 5', '无'] as const;
