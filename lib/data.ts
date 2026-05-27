// Filename: lib/data.ts
// Version: v0.7.1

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
];

export const brands = Array.from(new Set(routers.map(r => r.brand)));
export const wifiStandards = Array.from(new Set(routers.map(r => r.wifi_standard)));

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
