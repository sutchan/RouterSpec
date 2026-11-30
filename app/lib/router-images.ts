// Filename: app/lib/router-images.ts
// Version: v0.13.28

import { getBrandImage } from '@/lib/brand-config';
import { routerImageMap } from '@/lib/router-image-map';

// 机型官网图优先；没有匹配到官网图的型号回退到品牌占位图
export function getRouterImage(
  routerId: string,
  brand: string,
  model: string,
  imageUrl?: string,
): string {
  void model;
  const mapped = imageUrl || routerImageMap[routerId]?.url;
  if (mapped && /^https:\/\//.test(mapped)) return mapped;
  return getBrandImage(brand);
}
