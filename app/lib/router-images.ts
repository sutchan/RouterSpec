// Filename: app/lib/router-images.ts
// Version: v0.13.29

import { getBrandImage } from '@/lib/brand-config';
import { routerImageMap, hasRouterImage } from '@/lib/router-image-map';

export { hasRouterImage };

// 机型官网图优先；没有匹配到官网图的型号回退到品牌占位图。
// 只读取受控映射表，不接受外部传入任意 URL，避免开放重定向/混合内容风险。
export function getRouterImage(routerId: string, brand: string): string {
  return routerImageMap[routerId]?.url ?? getBrandImage(brand);
}
