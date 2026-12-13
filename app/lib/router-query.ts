// Filename: app/lib/router-query.ts
// Version: v0.13.56

import type { RouterSummary } from '@/lib/types/router-summary';
import type { SortOption, SortOrder } from '@/lib/types/router';
import { parsePrice } from '@/lib/parse-price';
import { getRouterDescriptor } from '@/lib/router-name';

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

export type RouterFilterQuery = Pick<RouterQuery, 'search' | 'brand' | 'standard'>;

// 搜索命中型号与中英文品牌；两字以上再匹配标准、速率、端口与功能标签，避免单字误命中
export function filterSummaries(items: RouterSummary[], query: RouterFilterQuery): RouterSummary[] {
  const keyword = query.search.trim().toLowerCase();
  return items.filter((router) => {
    const matchesIdentity = [
      router.name,
      router.model,
      router.brand_zh,
      router.brand,
      getRouterDescriptor(router, 'zh'),
      getRouterDescriptor(router, 'zh-Hant'),
    ].some((value) => value.toLowerCase().includes(keyword));
    const matchesSpecs =
      keyword.length >= 2 &&
      [router.wifi_standard, router.wireless_speed, router.ports, ...router.features].some(
        (value) => value.toLowerCase().includes(keyword),
      );
    const matchesSearch = !keyword || matchesIdentity || matchesSpecs;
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
  const direction = order === 'asc' ? 1 : -1;

  return [...items].sort((a, b) => {
    let result = 0;
    switch (sortBy) {
      case 'date': {
        const yearA = Number.parseInt(a.release_date, 10) || 0;
        const yearB = Number.parseInt(b.release_date, 10) || 0;
        result = yearA - yearB;
        break;
      }
      case 'price':
        result = parsePrice(a.price_range) - parsePrice(b.price_range);
        break;
      case 'model':
        result = a.model.localeCompare(b.model, 'zh-CN', { numeric: true });
        break;
    }
    // 反向时只翻转比较结果，相等项保持原顺序，避免 reverse() 破坏稳定排序
    return result * direction;
  });
}

export function clampPage(page: number, totalPages: number): number {
  if (!Number.isFinite(page) || page < 1) return 1;
  return Math.max(1, Math.min(Math.floor(page), Math.max(1, totalPages)));
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const safePage = clampPage(page, Math.ceil(items.length / pageSize));
  return items.slice((safePage - 1) * pageSize, safePage * pageSize);
}
