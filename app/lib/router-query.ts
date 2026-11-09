// Filename: app/lib/router-query.ts
// Version: v0.13.24

import type { RouterSummary } from '@/lib/types/router-summary';
import type { SortOption, SortOrder } from '@/lib/types/router';
import { parsePrice } from '@/lib/parse-price';

export interface RouterQuery {
  search: string;
  brand: string | null;
  standard: string | null;
  sortBy: SortOption;
  order: SortOrder;
}

export const DEFAULT_QUERY: RouterQuery = {
  search: '',
  brand: null,
  standard: null,
  sortBy: 'date',
  order: 'desc',
};

// 搜索命中 name/model/中英文品牌，空串视为不过滤
export function filterSummaries(items: RouterSummary[], query: RouterQuery): RouterSummary[] {
  const keyword = query.search.trim().toLowerCase();
  return items.filter((router) => {
    const matchesSearch =
      !keyword ||
      [router.name, router.model, router.brand_zh, router.brand].some((value) =>
        value.toLowerCase().includes(keyword),
      );
    const matchesBrand = !query.brand || router.brand === query.brand;
    const matchesStandard = !query.standard || router.wifi_standard === query.standard;
    return matchesSearch && matchesBrand && matchesStandard;
  });
}

export function sortSummaries(
  items: RouterSummary[],
  sortBy: SortOption,
  order: SortOrder,
): RouterSummary[] {
  const sorted = [...items].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return parseInt(a.release_date, 10) - parseInt(b.release_date, 10);
      case 'price':
        return parsePrice(a.price_range) - parsePrice(b.price_range);
      case 'model':
        return a.model.localeCompare(b.model);
      default:
        return 0;
    }
  });
  return order === 'asc' ? sorted : sorted.reverse();
}

export function clampPage(page: number, totalPages: number): number {
  if (!Number.isFinite(page) || page < 1) return 1;
  return Math.max(1, Math.min(Math.floor(page), Math.max(1, totalPages)));
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const safePage = clampPage(page, Math.ceil(items.length / pageSize));
  return items.slice((safePage - 1) * pageSize, safePage * pageSize);
}
