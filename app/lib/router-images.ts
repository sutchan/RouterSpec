// Filename: app/lib/router-images.ts
// Version: v0.13.46

import { getBrandImage } from '@/lib/brand-config';
import { getBrandLogoByBrand } from '@/lib/brand-logos';
import { routerImageMap, hasRouterImage } from '@/lib/router-image-map';

export { hasRouterImage };

// 机型官网图优先；没有匹配到官网图的型号回退到品牌 Logo，而不是通用路由器插画。
// 只读取受控映射表，不接受外部传入任意 URL，避免开放重定向/混合内容风险。
export function getRouterImage(routerId: string, brand: string): string {
  return routerImageMap[routerId]?.url ?? getBrandLogoByBrand(brand) ?? getBrandImage(brand);
}

// 仅在「无真实机型图且品牌 Logo 存在」时返回 true，用于把 Logo 按 30% 尺寸展示，
// 不要把通用占位图或正常产品图误判为 Logo 回退。
export function isBrandLogoFallback(routerId: string, brand: string): boolean {
  return !hasRouterImage(routerId) && getBrandLogoByBrand(brand) !== undefined;
}
