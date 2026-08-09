// Filename: lib/router-images.ts
// Version: v0.13.19

export function getRouterImage(routerId: string, brand: string, model: string): string {
  // 品牌级别的默认主图（按品牌生成，离线可用，统一深色风格）
  const brandImageMap: Record<string, string> = {
    'TP-Link': '/images/routers/tp-link.svg',
    'ASUS': '/images/routers/asus.svg',
    'Netgear': '/images/routers/netgear.svg',
    'Xiaomi': '/images/routers/xiaomi.svg',
    'Huawei': '/images/routers/huawei.svg',
    'Redmi': '/images/routers/redmi.svg',
    'Linksys': '/images/routers/linksys.svg',
    'H3C': '/images/routers/h3c.svg',
    'ZTE': '/images/routers/zte.svg',
    'Honor': '/images/routers/honor.svg',
    'Mercusys': '/images/routers/mercusys.svg',
    'Tenda': '/images/routers/tenda.svg',
    'Ruijie': '/images/routers/ruijie.svg',
    'Ubiquiti': '/images/routers/ubiquiti.svg',
    'MikroTik': '/images/routers/mikrotik.svg',
  };

  if (brandImageMap[brand]) {
    return brandImageMap[brand];
  }

  // Default placeholder
  return '/images/placeholder-router.svg';
}

export function getRouterPlaceholder(routerId: string, brand: string, model: string): string {
  // Create a consistent placeholder based on brand/model
  return `/images/placeholder-router.svg`;
}
