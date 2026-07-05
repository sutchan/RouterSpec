// Filename: lib/data.ts
// Version: v0.11.0

import { cache } from 'react';
import type { RouterSpec } from './types/router';

import routersData from '@/public/data/routers.json';

export const routers: RouterSpec[] = routersData as unknown as RouterSpec[];

export type { RouterSpec } from './types/router';

const routerIdMap = new Map<string, RouterSpec>();
const brandSet = new Set<string>();
const wifiStandardSet = new Set<string>();

for (const router of routers) {
  routerIdMap.set(router.id, router);
  brandSet.add(router.brand);
  wifiStandardSet.add(router.wifi_standard);
}

export const brands: string[] = Array.from(brandSet);
export const wifiStandards: string[] = Array.from(wifiStandardSet);

export const getRouterById = cache((id: string): RouterSpec | undefined => {
  return routerIdMap.get(id);
});

export function filterRouters(
  routersToFilter: RouterSpec[],
  filters: {
    searchQuery?: string;
    brand?: string | null;
    wifiStandard?: string | null;
  }
): RouterSpec[] {
  const hasSearch = Boolean(filters.searchQuery);
  const hasBrand = Boolean(filters.brand);
  const hasStandard = Boolean(filters.wifiStandard);

  if (!hasSearch && !hasBrand && !hasStandard) {
    return routersToFilter;
  }

  const searchLower = filters.searchQuery?.toLowerCase() ?? '';

  return routersToFilter.filter(r => {
    if (hasBrand && r.brand !== filters.brand) return false;
    if (hasStandard && r.wifi_standard !== filters.wifiStandard) return false;
    if (hasSearch) {
      return (
        r.model.toLowerCase().includes(searchLower) ||
        r.brand.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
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
