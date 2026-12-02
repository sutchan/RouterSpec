// Filename: app/lib/storage.ts
// Version: v0.13.29

import type { Review } from '@/lib/types/router';
import { isLocale, DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config';
import type { Theme } from '@/context/theme-context';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';

export interface StorageOptions<T> {
  key: string;
  defaultValue: T;
  validator?: (value: unknown) => value is T;
}

export interface Storage<T> {
  key: string;
  defaultValue: T;
  load(): T;
  save: (data: T) => boolean;
  remove: () => boolean;
  has(): boolean;
}

// 存储写入失败统一事件：写入方派发，ToastProvider 统一提示，避免偏好静默丢失
export const STORAGE_ERROR_EVENT = 'routerspec:storage-error';
export interface StorageErrorDetail {
  key: string;
}

export function createStorage<T>(options: StorageOptions<T>): Storage<T> {
  const { key, defaultValue, validator } = options;

  return {
    key,
    defaultValue,

    load(): T {
      if (typeof window === 'undefined') return defaultValue;
      try {
        const stored = localStorage.getItem(key);
        if (!stored) return defaultValue;
        const parsed = JSON.parse(stored);
        if (validator && !validator(parsed)) {
          console.warn(`Storage validation failed for key: ${key}, using default value`);
          return defaultValue;
        }
        return parsed;
      } catch (error) {
        console.error(`Failed to load storage for key: ${key}:`, error);
        return defaultValue;
      }
    },

    save(data: T): boolean {
      if (typeof window === 'undefined') return false;
      try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
      } catch (error) {
        console.error(`Failed to save ${key} to storage:`, error);
        return false;
      }
    },

    remove(): boolean {
      if (typeof window === 'undefined') return false;
      try {
        localStorage.removeItem(key);
        return true;
      } catch (error) {
        console.error(`Failed to remove ${key} from storage:`, error);
        return false;
      }
    },

    // 区分「用户显式设置过」与「使用默认值」，供浏览器语言探测使用
    has(): boolean {
      if (typeof window === 'undefined') return false;
      try {
        return localStorage.getItem(key) !== null;
      } catch {
        return false;
      }
    },
  };
}

// 校验器：所有从 localStorage 读取的数据都必须通过类型与枚举校验
export function isValidStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function isValidReview(value: unknown): value is Review {
  if (typeof value !== 'object' || value === null) return false;
  const review = value as Record<string, unknown>;
  return (
    typeof review.id === 'string' &&
    review.id.length > 0 &&
    review.id.length <= 64 &&
    typeof review.routerId === 'string' &&
    review.routerId.length > 0 &&
    review.routerId.length <= 64 &&
    typeof review.rating === 'number' &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.comment === 'string' &&
    review.comment.length <= 1000 &&
    typeof review.userName === 'string' &&
    review.userName.length <= 50 &&
    typeof review.date === 'string' &&
    review.date.length <= 10
  );
}

export function isValidReviewsArray(value: unknown): value is Review[] {
  return Array.isArray(value) && value.every((item) => isValidReview(item));
}

export { isLocale as isValidLocale };

export function isValidTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

export type DefaultSort = 'date' | 'price' | 'model';
export type PageSize = 12 | 24 | 48;

export interface AppSettings {
  showModelImage: boolean;
  defaultSort: DefaultSort;
  pageSize: PageSize;
  compactDensity: boolean;
  reduceMotion: boolean;
}

export function isValidSettings(value: unknown): value is AppSettings {
  if (typeof value !== 'object' || value === null) return false;
  const settings = value as Record<string, unknown>;
  return (
    typeof settings.showModelImage === 'boolean' &&
    (settings.defaultSort === 'date' ||
      settings.defaultSort === 'price' ||
      settings.defaultSort === 'model') &&
    (settings.pageSize === 12 || settings.pageSize === 24 || settings.pageSize === 48) &&
    typeof settings.compactDensity === 'boolean' &&
    typeof settings.reduceMotion === 'boolean'
  );
}

export const comparisonStorage = createStorage<string[]>({
  key: LOCAL_STORAGE_KEYS.COMPARISON_ROUTERS,
  defaultValue: [],
  validator: isValidStringArray,
});

export const localeStorage = createStorage<Locale>({
  key: LOCAL_STORAGE_KEYS.LOCALE,
  defaultValue: DEFAULT_LOCALE,
  validator: isLocale,
});

export const themeStorage = createStorage<Theme>({
  key: LOCAL_STORAGE_KEYS.THEME,
  defaultValue: 'dark',
  validator: isValidTheme,
});

export const settingsStorage = createStorage<AppSettings>({
  key: LOCAL_STORAGE_KEYS.SETTINGS,
  // 机型图默认开启，用户仍可在设置里关闭；避免官方图上线后对新访客不可见
  defaultValue: {
    showModelImage: true,
    defaultSort: 'date',
    pageSize: 12,
    compactDensity: false,
    reduceMotion: false,
  },
  validator: isValidSettings,
});

// routerId 会拼进存储 key，统一编码净化，避免污染其他键
export function createReviewsStorage(routerId: string): Storage<Review[]> {
  const safeId = encodeURIComponent(routerId).slice(0, 64);
  return createStorage<Review[]>({
    key: `${LOCAL_STORAGE_KEYS.REVIEWS_PREFIX}${safeId}`,
    defaultValue: [],
    validator: isValidReviewsArray,
  });
}
