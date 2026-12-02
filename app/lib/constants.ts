// Filename: app/lib/constants.ts
// Version: v0.13.29

export const APP_NAME = 'RouterSpec';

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
