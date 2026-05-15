import { describe, it, expect, beforeEach } from 'vitest';
import {
  loadComparisonData,
  loadReviewsData,
  loadLocaleData,
  loadThemeData,
  saveToStorage,
  removeFromStorage
} from '@/lib/storage';

// 模拟 localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('Storage Functions', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  describe('loadComparisonData', () => {
    it('should return empty array when no data', () => {
      const result = loadComparisonData();
      expect(result.selectedRouters).toEqual([]);
    });

    it('should load valid comparison data', () => {
      localStorageMock.setItem('comparison_routers', JSON.stringify(['router1', 'router2']));
      const result = loadComparisonData();
      expect(result.selectedRouters).toEqual(['router1', 'router2']);
    });

    it('should return empty array for invalid data', () => {
      localStorageMock.setItem('comparison_routers', 'invalid json');
      const result = loadComparisonData();
      expect(result.selectedRouters).toEqual([]);
    });

    it('should return empty array for non-array data', () => {
      localStorageMock.setItem('comparison_routers', JSON.stringify('string'));
      const result = loadComparisonData();
      expect(result.selectedRouters).toEqual([]);
    });
  });

  describe('loadReviewsData', () => {
    it('should return empty array when no data', () => {
      const result = loadReviewsData('router-id');
      expect(result.reviews).toEqual([]);
    });

    it('should load valid reviews data', () => {
      const reviews = [
        {
          id: '1',
          routerId: 'router-id',
          rating: 5,
          comment: 'Great!',
          userName: 'John',
          date: '2024-01-01'
        }
      ];
      localStorageMock.setItem('reviews_router-id', JSON.stringify(reviews));
      const result = loadReviewsData('router-id');
      expect(result.reviews).toHaveLength(1);
      expect(result.reviews[0].comment).toBe('Great!');
    });

    it('should return empty array for invalid reviews', () => {
      const invalidReviews = [
        {
          id: '1',
          routerId: 'router-id',
          rating: 6, // Invalid rating
          comment: 'Great!',
          userName: 'John',
          date: '2024-01-01'
        }
      ];
      localStorageMock.setItem('reviews_router-id', JSON.stringify(invalidReviews));
      const result = loadReviewsData('router-id');
      expect(result.reviews).toEqual([]);
    });
  });

  describe('loadLocaleData', () => {
    it('should return zh-CN when no data', () => {
      const result = loadLocaleData();
      expect(result.locale).toBe('zh-CN');
    });

    it('should load valid locale data', () => {
      localStorageMock.setItem('locale', JSON.stringify('en'));
      const result = loadLocaleData();
      expect(result.locale).toBe('en');
    });

    it('should return zh-CN for invalid locale', () => {
      localStorageMock.setItem('locale', JSON.stringify('invalid'));
      const result = loadLocaleData();
      expect(result.locale).toBe('zh-CN');
    });
  });

  describe('loadThemeData', () => {
    it('should return dark when no data', () => {
      const result = loadThemeData();
      expect(result.theme).toBe('dark');
    });

    it('should load valid theme data', () => {
      localStorageMock.setItem('theme', JSON.stringify('light'));
      const result = loadThemeData();
      expect(result.theme).toBe('light');
    });

    it('should return dark for invalid theme', () => {
      localStorageMock.setItem('theme', JSON.stringify('invalid'));
      const result = loadThemeData();
      expect(result.theme).toBe('dark');
    });
  });

  describe('saveToStorage', () => {
    it('should save data to localStorage', () => {
      const data = { test: 'value' };
      const result = saveToStorage('test-key', data);
      expect(result).toBe(true);
      expect(localStorageMock.getItem('test-key')).toBe(JSON.stringify(data));
    });

    it('should handle complex objects', () => {
      const data = {
        array: [1, 2, 3],
        nested: { key: 'value' },
        boolean: true,
        number: 42
      };
      saveToStorage('complex-key', data);
      expect(JSON.parse(localStorageMock.getItem('complex-key')!)).toEqual(data);
    });
  });

  describe('removeFromStorage', () => {
    it('should remove data from localStorage', () => {
      localStorageMock.setItem('test-key', 'value');
      const result = removeFromStorage('test-key');
      expect(result).toBe(true);
      expect(localStorageMock.getItem('test-key')).toBeNull();
    });
  });
});
