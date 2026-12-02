// Filename: app/lib/summaries.ts
// Version: v0.13.29

import type { RouterSummary } from '@/lib/types/router-summary';
import type { WifiStandard } from '@/lib/types/router';
import indexData from '../../public/data/routers.index.json';

// 精简索引由 scripts/build-router-index.mjs 从 routers.json 生成，字段与类型由脚本和 CI 校验
export const routerSummaries: RouterSummary[] = indexData as unknown as RouterSummary[];

// 品牌与 WiFi 标准均由数据实算，不再维护硬编码清单
export const brands: string[] = Array.from(new Set(routerSummaries.map((r) => r.brand)));

// WiFi 标准筛选项：常见新标准置前，其余按中文排序，避免数据新增后仍需改代码
const WIFI_STANDARD_ORDER: readonly WifiStandard[] = [
  'WiFi 7',
  'WiFi 6E',
  'WiFi 6',
  'WiFi 5',
  '无',
];
const observedStandards = Array.from(
  new Set(routerSummaries.map((r) => r.wifi_standard).filter((value) => Boolean(value))),
);
export const wifiStandards: string[] = [
  ...WIFI_STANDARD_ORDER.filter((standard) => observedStandards.includes(standard)),
  ...observedStandards
    .filter((standard) => !WIFI_STANDARD_ORDER.includes(standard))
    .sort((a, b) => a.localeCompare(b, 'zh-CN')),
];
