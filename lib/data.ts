// Filename: lib/data.ts
// Version: v0.8.0

import type { RouterSpec } from './types/router';

export type { RouterSpec } from './types/router';

let cachedRouters: RouterSpec[] | null = null;

export async function getRouters(): Promise<RouterSpec[]> {
  if (cachedRouters) {
    return cachedRouters;
  }

  try {
    const response = await fetch('/data/routers.json');
    if (!response.ok) {
      throw new Error(`Failed to fetch routers data: ${response.status}`);
    }
    cachedRouters = await response.json() as RouterSpec[];
    return cachedRouters;
  } catch (error) {
    console.error('Failed to load routers data:', error);
    return [];
  }
}

export function getRouterById(routers: RouterSpec[], id: string): RouterSpec | undefined {
  return routers.find((router) => router.id === id);
}

export function filterRouters(
  routers: RouterSpec[],
  filters: {
    searchQuery?: string;
    brand?: string | null;
    wifiStandard?: string | null;
  }
): RouterSpec[] {
  return routers.filter((router) => {
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesSearch =
        router.model.toLowerCase().includes(query) ||
        router.brand.toLowerCase().includes(query) ||
        router.cpu.toLowerCase().includes(query) ||
        router.chipset.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

    if (filters.brand && router.brand !== filters.brand) {
      return false;
    }

    if (filters.wifiStandard && router.wifi_standard !== filters.wifiStandard) {
      return false;
    }

    return true;
  });
}

export function sortRouters(
  routers: RouterSpec[],
  sortBy: 'date' | 'price' | 'model',
  order: 'asc' | 'desc' = 'desc'
): RouterSpec[] {
  const sorted = [...routers].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'date':
        comparison = a.release_year - b.release_year;
        break;
      case 'price':
        const priceA = parsePriceRange(a.price_range);
        const priceB = parsePriceRange(b.price_range);
        comparison = priceA - priceB;
        break;
      case 'model':
        comparison = a.model.localeCompare(b.model);
        break;
    }

    return order === 'asc' ? comparison : -comparison;
  });

  return sorted;
}

function parsePriceRange(priceRange: string): number {
  const match = priceRange.match(/¥(\d+)-¥(\d+)/);
  if (match) {
    const min = parseInt(match[1], 10);
    const max = parseInt(match[2], 10);
    return (min + max) / 2;
  }
  return 0;
}

export function getBrands(routers: RouterSpec[]): string[] {
  return Array.from(new Set(routers.map((r) => r.brand))).sort();
}

export function getWifiStandards(routers: RouterSpec[]): string[] {
  return Array.from(new Set(routers.map((r) => r.wifi_standard))).sort();
}

export function getRoutersByBrand(routers: RouterSpec[], brand: string): RouterSpec[] {
  return routers.filter((r) => r.brand === brand);
}

export function getRoutersByWifiStandard(routers: RouterSpec[], standard: string): RouterSpec[] {
  return routers.filter((r) => r.wifi_standard === standard);
}

export const shareTexts = [
  "发现了一个超棒的路由器硬件参数数据库！专业的路由器对比工具，助你选出最强路由。",
  "需要买路由器？这里有完整的路由器规格参数和对比功能，再也不纠结选哪款了！",
  "RouterSpec - 专业的路由器硬件参数数据库，查询 CPU、内存、无线芯片方案，全方位对比！",
  "想了解路由器的真实性能？来这里查看详细规格参数，多款机型同屏对比！",
  "路由器选购必看！这里有最全的路由器硬件参数和对比功能，帮你做最明智的选择。",
  "发现宝藏网站！专业的路由器参数数据库，WiFi 6/6E/7 标准对比，一目了然！",
  "不再被商家忽悠！RouterSpec 提供真实的路由器硬件参数，让你买得明明白白。",
  "路由爱好者福音！这里有详细的路由器规格参数，硬核配置一网打尽！",
  "选择困难症救星！多款路由器同屏对比，优劣势一目了然，拒绝选择困难！",
  "RouterSpec - 你的路由器选购指南，专业参数对比，助你选出最适合的路由器！"
];
