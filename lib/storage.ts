// Filename: lib/storage.ts
// Version: v0.7.1

import type { Review } from '@/lib/types/router';
import type { Locale } from '@/lib/types/router';
import type { Theme } from '@/context/theme-context';

export interface ComparisonData {
  selectedRouters: string[];
}

export interface ReviewsData {
  reviews: Review[];
}

export interface LocaleData {
  locale: Locale;
}

export interface ThemeData {
  theme: Theme;
}

function isValidStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === 'string')
  );
}

function isValidReview(value: unknown): value is Review {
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

function isValidReviewsArray(value: unknown): value is Review[] {
  return (
    Array.isArray(value) &&
    value.every((item) => isValidReview(item))
  );
}

function isValidLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'zh-CN';
}

function isValidTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

export function loadComparisonData(): ComparisonData {
  if (typeof window === 'undefined') {
    return { selectedRouters: [] };
  }

  try {
    const stored = localStorage.getItem('comparison_routers');
    if (!stored) {
      return { selectedRouters: [] };
    }

    const parsed = JSON.parse(stored);
    
    // 验证数据结构
    if (!isValidStringArray(parsed)) {
      console.warn('Invalid comparison data structure, resetting');
      return { selectedRouters: [] };
    }

    // 过滤掉无效的 ID
    const validRouters = parsed.filter((id) => 
      typeof id === 'string' && id.length > 0
    );

    return { selectedRouters: validRouters };
  } catch (error) {
    console.error('Failed to load comparison data:', error);
    return { selectedRouters: [] };
  }
}

export function loadReviewsData(routerId: string): ReviewsData {
  if (typeof window === 'undefined') {
    return { reviews: [] };
  }

  try {
    const key = `reviews_${routerId}`;
    const stored = localStorage.getItem(key);
    
    if (!stored) {
      return { reviews: [] };
    }

    const parsed = JSON.parse(stored);
    
    if (!isValidReviewsArray(parsed)) {
      console.warn(`Invalid reviews data for router ${routerId}, resetting`);
      return { reviews: [] };
    }

    return { reviews: parsed };
  } catch (error) {
    console.error(`Failed to load reviews for router ${routerId}:`, error);
    return { reviews: [] };
  }
}

export function loadLocaleData(): LocaleData {
  if (typeof window === 'undefined') {
    return { locale: 'zh-CN' };
  }

  try {
    const stored = localStorage.getItem('locale');
    
    if (!stored) {
      return { locale: 'zh-CN' };
    }

    const parsed = JSON.parse(stored);
    
    if (!isValidLocale(parsed)) {
      console.warn('Invalid locale data, resetting to default');
      return { locale: 'zh-CN' };
    }

    return { locale: parsed };
  } catch (error) {
    console.error('Failed to load locale data:', error);
    return { locale: 'zh-CN' };
  }
}

export function loadThemeData(): ThemeData {
  if (typeof window === 'undefined') {
    return { theme: 'dark' };
  }

  try {
    const stored = localStorage.getItem('theme');
    
    if (!stored) {
      return { theme: 'dark' };
    }

    const parsed = JSON.parse(stored);
    
    if (!isValidTheme(parsed)) {
      console.warn('Invalid theme data, resetting to default');
      return { theme: 'dark' };
    }

    return { theme: parsed };
  } catch (error) {
    console.error('Failed to load theme data:', error);
    return { theme: 'dark' };
  }
}

export function saveToStorage<T>(key: string, data: T): boolean {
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
}

export function removeFromStorage(key: string): boolean {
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
