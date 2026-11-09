// Filename: app/lib/summaries.ts
// Version: v0.13.24

import type { RouterSummary } from '@/lib/types/router-summary';
import indexData from '../../public/data/routers.index.json';

// 精简索引由 scripts/build-router-index.mjs 从 routers.json 生成，字段与类型由脚本和 CI 校验
export const routerSummaries: RouterSummary[] = indexData as unknown as RouterSummary[];

// 品牌与 WiFi 标准均由数据实算，不再维护硬编码清单
export const brands: string[] = Array.from(new Set(routerSummaries.map((r) => r.brand)));
