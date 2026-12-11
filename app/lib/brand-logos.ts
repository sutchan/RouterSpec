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
  fast: '/images/brands/fast.webp',
  netcore: '/images/brands/netcore.webp',
  '360': '/images/brands/360.webp',
  'jd-cloud': '/images/brands/jd-cloud.webp',
  glinet: '/images/brands/glinet.webp',
  maipu: '/images/brands/maipu.webp',
  dcn: '/images/brands/dcn.webp',
  feiyuxing: '/images/brands/feiyuxing.webp',
  aite: '/images/brands/aite.webp',
  wayos: '/images/brands/wayos.webp',
  sangfor: '/images/brands/sangfor.webp',
  fiberhome: '/images/brands/fiberhome.webp',
  ty: '/images/brands/ty.webp',
  jiulian: '/images/brands/jiulian.webp',
  skyworth: '/images/brands/skyworth.webp',
  youhua: '/images/brands/youhua.webp',
  edimax: '/images/brands/edimax.webp',
  draytek: '/images/brands/draytek.webp',
  engenius: '/images/brands/engenius.webp',
  totolink: '/images/brands/totolink.webp',
  iptime: '/images/brands/iptime.webp',
  buffalo: '/images/brands/buffalo.webp',
  elecom: '/images/brands/elecom.webp',
  avm: '/images/brands/avm.webp',
  firewalla: '/images/brands/firewalla.webp',
  plume: '/images/brands/plume.webp',
  cisco: '/images/brands/cisco.webp',
  aruba: '/images/brands/aruba.webp',
  juniper: '/images/brands/juniper.webp',
  fortinet: '/images/brands/fortinet.webp',
  ruckus: '/images/brands/ruckus.webp',
};

export function getBrandLogo(slug: string): string | undefined {
  return BRAND_LOGO_MAP[slug];
}

// 将数据中的品牌显示名归一为 Logo 文件名使用的 slug，例如
// TP-Link → tp-link、D-Link → d-link、Google Nest → google-nest。
export function brandToSlug(brand: string): string {
  const slug = brand
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  // GL.iNet 的数据显示名归一后是 gl-inet，品牌档案 slug 为 glinet。
  if (slug === 'gl-inet') return 'glinet';
  // Unionman 的数据显示名为 Unionman，品牌档案 slug 为 jiulian。
  if (slug === 'unionman') return 'jiulian';
  return slug;
}

export function getBrandLogoByBrand(brand: string): string | undefined {
  return getBrandLogo(brandToSlug(brand));
}
