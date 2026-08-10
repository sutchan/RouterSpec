// Filename: lib/storage.ts
// Version: v0.13.21

import type { Review } from '@/lib/types/router';
import type { Locale } from '@/lib/types/router';
import type { Theme } from '@/context/theme-context';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';

export interface StorageOptions<T> {
  key: string;
  defaultValue: T;
  validator?: (value: unknown) => value is T;
}

export interface Storage<T> {
  load(): T;
  save: (data: T) => boolean;
  remove: () => boolean;
}

export function createStorage<T>(options: StorageOptions<T>): Storage<T> {
  const { key, defaultValue, validator } = options;

  return {
    load(): T {
      if (typeof window === 'undefined') {
        return defaultValue;
      }

      try {
        const stored = localStorage.getItem(key);
        if (!stored) {
          return defaultValue;
        }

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
      if (typeof window === 'undefined') {
        return false;
      }

      try {
        const serialized = JSON.stringify(data);
        localStorage.setItem(key, serialized);
        return true;
      } catch (error) {
        console.error(`Failed to save ${key} to storage:`, error);
        return false;
      }
    },

    remove(): boolean {
      if (typeof window === 'undefined') {
        return false;
      }

      try {
        localStorage.removeItem(key);
        return true;
      } catch (error) {
        console.error(`Failed to remove ${key} from storage:`, error);
        return false;
      }
    }
  };
}

// Validators
export function isValidStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === 'string')
  );
}

export function isValidReview(value: unknown): value is Review {
  if (typeof value !== 'object' || value === null) return false;
  const review = value as Record<string, unknown>;
  return (
    typeof review.id === 'string' &&
    typeof review.routerId === 'string' &&
    typeof review.rating === 'number' &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.comment === 'string' &&
    typeof review.userName === 'string' &&
    typeof review.date === 'string'
  );
}

export function isValidReviewsArray(value: unknown): value is Review[] {
  return (
    Array.isArray(value) &&
    value.every((item) => isValidReview(item))
  );
}

export function isValidLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'zh-CN';
}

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
    (settings.defaultSort === 'date' || settings.defaultSort === 'price' || settings.defaultSort === 'model') &&
    (settings.pageSize === 12 || settings.pageSize === 24 || settings.pageSize === 48) &&
    typeof settings.compactDensity === 'boolean' &&
    typeof settings.reduceMotion === 'boolean'
  );
}

// Pre-configured storage instances
export const comparisonStorage = createStorage<string[]>({
  key: LOCAL_STORAGE_KEYS.COMPARISON_ROUTERS,
  defaultValue: [],
  validator: isValidStringArray
});

export const localeStorage = createStorage<Locale>({
  key: LOCAL_STORAGE_KEYS.LOCALE,
  defaultValue: 'zh-CN',
  validator: isValidLocale
});

export const themeStorage = createStorage<Theme>({
  key: LOCAL_STORAGE_KEYS.THEME,
  defaultValue: 'dark',
  validator: isValidTheme
});

export const settingsStorage = createStorage<AppSettings>({
  key: LOCAL_STORAGE_KEYS.SETTINGS,
  defaultValue: {
    showModelImage: false,
    defaultSort: 'date',
    pageSize: 12,
    compactDensity: false,
    reduceMotion: false,
  },
  validator: isValidSettings
});

export function createReviewsStorage(routerId: string): Storage<Review[]> {
  return createStorage<Review[]>({
    key: `${LOCAL_STORAGE_KEYS.REVIEWS_PREFIX}${routerId}`,
    defaultValue: [],
    validator: isValidReviewsArray
  });
}
