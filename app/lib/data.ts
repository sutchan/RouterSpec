// Filename: app/lib/data.ts
// Version: v0.13.24

// 仅服务端模块：全量数据不得被任何 'use client' 组件 import，避免进入客户端 Bundle。
// 客户端请改用 app/lib/summaries.ts 的精简索引。
import type { RouterSpec } from '@/lib/types/router';
import routersData from '../../public/data/routers.json';

export const routers: RouterSpec[] = routersData as unknown as RouterSpec[];

export type { RouterSpec } from '@/lib/types/router';

export const brands: string[] = Array.from(new Set(routers.map((r) => r.brand)));

export function getRouterById(id: string): RouterSpec | undefined {
  return routers.find((r) => r.id === id);
}

// sitemap 的 lastModified 取数据中最新机型年份，避免每次构建都声称「刚刚更新」
const latestYear = Math.max(...routers.map((r) => parseInt(r.release_date, 10) || 0));
export const DATA_UPDATED_AT = new Date(Date.UTC(latestYear, 0, 1));
