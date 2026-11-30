// Filename: app/lib/router-image-map.ts
// Version: v0.13.28

// 官网机型白底图映射。只有确认过官方产品页/官方素材的型号才登记；
// 未登记的型号由 getRouterImage 回退到品牌占位图，不使用第三方来源冒充官网图。
export interface RouterImageAsset {
  url: string;
  site: string;
}

export const routerImageMap: Record<string, RouterImageAsset> = {
  'asus-ax86u-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-ax86u-pro.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-ac86u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ac86u.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-ac88u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ac88u.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-ax55': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax55.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-ax58u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax58u.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-ax82u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax82u.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-ax86u-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax86u-pro.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-be58u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-be58u.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-be88u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-be88u.webp',
    site: 'https://www.asus.com',
  },
  'asus-rt-be96u': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-be96u.webp',
    site: 'https://www.asus.com',
  },
  'asus-tuf-gaming-ax4200': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-tuf-gaming-ax4200.webp',
    site: 'https://www.asus.com',
  },
  'asus-zenwifi-bt10': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-zenwifi-bt10.webp',
    site: 'https://www.asus.com',
  },
  'h3c-magic-nx15': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/h3c-magic-nx15.webp',
    site: 'https://www.h3c.com',
  },
  'h3c-magic-nx15000': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/h3c-magic-nx15000.webp',
    site: 'https://www.h3c.com',
  },
  'h3c-magic-nx30-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/h3c-magic-nx30-pro.webp',
    site: 'https://www.h3c.com',
  },
  'h3c-magic-nx54-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/h3c-magic-nx54-pro.webp',
    site: 'https://www.h3c.com',
  },
  'huawei-ax3': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-ax3.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-ax6': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-ax6.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-be3-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-be3-pro.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-be3-pro-25g': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-be3-pro-25g.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-be7-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-be7-pro.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-q6': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-q6.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-router-ax2-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-router-ax2-pro.webp',
    site: 'https://consumer.huawei.com',
  },
  'huawei-router-be7-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/huawei-router-be7-pro.webp',
    site: 'https://consumer.huawei.com',
  },
  'mercusys-ac12': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mercusys-ac12.webp',
    site: 'https://www.mercusys.com',
  },
  'mercusys-halo-s12': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mercusys-halo-s12.webp',
    site: 'https://www.mercusys.com',
  },
  'mercusys-mr50g': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mercusys-mr50g.webp',
    site: 'https://www.mercusys.com',
  },
  'mercusys-mr70x': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mercusys-mr70x.webp',
    site: 'https://www.mercusys.com',
  },
  'mikrotik-audience': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mikrotik-audience.webp',
    site: 'https://mikrotik.com',
  },
  'mikrotik-cap-ac': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mikrotik-cap-ac.webp',
    site: 'https://mikrotik.com',
  },
  'mikrotik-cap-ax': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mikrotik-cap-ax.webp',
    site: 'https://mikrotik.com',
  },
  'mikrotik-hap-ac3': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mikrotik-hap-ac3.webp',
    site: 'https://mikrotik.com',
  },
  'mikrotik-hap-ax3': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mikrotik-hap-ax3.webp',
    site: 'https://mikrotik.com',
  },
  'mikrotik-rb5009': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/mikrotik-rb5009.webp',
    site: 'https://mikrotik.com',
  },
  'netgear-nighthawk-rax120': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/netgear-nighthawk-rax120.webp',
    site: 'https://www.netgear.com',
  },
  'netgear-nighthawk-rax70': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/netgear-nighthawk-rax70.webp',
    site: 'https://www.netgear.com',
  },
  'netgear-nighthawk-rs200': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/netgear-nighthawk-rs200.webp',
    site: 'https://www.netgear.com',
  },
  'netgear-nighthawk-rs500': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/netgear-nighthawk-rs500.webp',
    site: 'https://www.netgear.com',
  },
  'netgear-nighthawk-rs700s': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/netgear-nighthawk-rs700s.webp',
    site: 'https://www.netgear.com',
  },
  'tp-link-archer-ax1800': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-ax1800.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-ax3000': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-ax3000.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-ax3200': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-ax3200.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-ax6000': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-ax6000.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-ax72-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-ax72-pro.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-ax73': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-ax73.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-be3600': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-be3600.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-be550': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-be550.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-be800': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-be800.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-be900': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-be900.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-c1200': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-c1200.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-c6': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-c6.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-c7': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-c7.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-archer-c80': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-c80.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-be65': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-be65.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-be75': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-be75.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-be85': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-be85.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-m9-plus': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-m9-plus.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-x50': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-x50.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-x60': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-x60.webp',
    site: 'https://www.tp-link.com',
  },
  'tp-link-deco-xe75': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-deco-xe75.webp',
    site: 'https://www.tp-link.com',
  },
  'ubiquiti-dream-machine': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/ubiquiti-dream-machine.webp',
    site: 'https://store.ui.com',
  },
  'ubiquiti-edgerouter-x': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/ubiquiti-edgerouter-x.webp',
    site: 'https://store.ui.com',
  },
  'ubiquiti-u7-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/ubiquiti-u7-pro.webp',
    site: 'https://store.ui.com',
  },
  'ubiquiti-u7-pro-max': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/ubiquiti-u7-pro-max.webp',
    site: 'https://store.ui.com',
  },
  'ubiquiti-udm-pro': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/ubiquiti-udm-pro.webp',
    site: 'https://store.ui.com',
  },
  'ubiquiti-unifi-dream-router': {
    url: 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/ubiquiti-unifi-dream-router.webp',
    site: 'https://store.ui.com',
  },
};

export function hasRouterImage(routerId: string): boolean {
  return Boolean(routerImageMap[routerId]?.url);
}
