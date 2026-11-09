// Filename: app/lib/router-images.ts
// Version: v0.13.24

import { getBrandImage } from '@/lib/brand-config';

// 保留既有签名以兼容调用方；当前按品牌选择离线可用的主图
export function getRouterImage(routerId: string, brand: string, model: string): string {
  void routerId;
  void model;
  return getBrandImage(brand);
}
