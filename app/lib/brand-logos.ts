// Filename: app/lib/brand-logos.ts
// Version: v0.13.42

// 品牌 Logo 使用公开的品牌标识资源，统一裁切、去白底并转为 WebP。
// 文件位于 public/images/brands/<slug>.webp，缺失时卡片回退到字母缩写。
export const BRAND_LOGO_MAP: Record<string, string> = {
  asus: '/images/brands/asus.webp',
  'tp-link': '/images/brands/tp-link.webp',
  xiaomi: '/images/brands/xiaomi.webp',
  redmi: '/images/brands/redmi.webp',
  huawei: '/images/brands/huawei.webp',
  netgear: '/images/brands/netgear.webp',
  linksys: '/images/brands/linksys.webp',
  h3c: '/images/brands/h3c.webp',
  zte: '/images/brands/zte.webp',
  honor: '/images/brands/honor.webp',
  mercusys: '/images/brands/mercusys.webp',
  tenda: '/images/brands/tenda.webp',
  ruijie: '/images/brands/ruijie.webp',
  ubiquiti: '/images/brands/ubiquiti.webp',
  mikrotik: '/images/brands/mikrotik.webp',
  cudy: '/images/brands/cudy.webp',
  acer: '/images/brands/acer.webp',
  keenetic: '/images/brands/keenetic.webp',
  'd-link': '/images/brands/d-link.webp',
  zyxel: '/images/brands/zyxel.webp',
  'google-nest': '/images/brands/google-nest.webp',
  'amazon-eero': '/images/brands/amazon-eero.webp',
  synology: '/images/brands/synology.webp',
};

export function getBrandLogo(slug: string): string | undefined {
  return BRAND_LOGO_MAP[slug];
}

// 将数据中的品牌显示名归一为 Logo 文件名使用的 slug，例如
// TP-Link → tp-link、D-Link → d-link、Google Nest → google-nest。
export function brandToSlug(brand: string): string {
  return brand
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getBrandLogoByBrand(brand: string): string | undefined {
  return getBrandLogo(brandToSlug(brand));
}
