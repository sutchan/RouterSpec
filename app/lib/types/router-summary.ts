// Filename: app/lib/types/router-summary.ts
// Version: v0.13.29

import type { RouterSpec } from '@/lib/types/router';

// 客户端列表/卡片/快速预览/比较栏所需的精简字段，由 scripts/build-router-index.mjs 生成
export type RouterSummary = Pick<
  RouterSpec,
  | 'id'
  | 'brand'
  | 'brand_zh'
  | 'model'
  | 'name'
  | 'price_range'
  | 'release_date'
  | 'wifi_standard'
  | 'wireless_speed'
  | 'cpu'
  | 'ram'
  | 'flash'
  | 'ports'
  | 'features'
  | 'status'
>;
