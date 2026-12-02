// Filename: app/lib/router-image-map.ts
// Version: v0.13.29

// 官网机型白底图映射。只有确认过官方产品页/官方素材的型号才登记；
// 未登记的型号由 getRouterImage 回退到品牌占位图，不使用第三方来源冒充官网图。
export interface RouterImageAsset {
  url: string;
  site: string;
}

const BLOB_BASE = 'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/';

const asset = (id: string, site: string): RouterImageAsset => ({
  url: `${BLOB_BASE}${id}.webp`,
  site,
});

export const routerImageMap: Record<string, RouterImageAsset> = {
  'asus-ax86u-pro': asset('asus-ax86u-pro', 'https://www.asus.com'),
  'asus-rt-ac86u': asset('asus-rt-ac86u', 'https://www.asus.com'),
  'asus-rt-ac88u': asset('asus-rt-ac88u', 'https://www.asus.com'),
  'asus-rt-ax55': asset('asus-rt-ax55', 'https://www.asus.com'),
  'asus-rt-ax58u': asset('asus-rt-ax58u', 'https://www.asus.com'),
  'asus-rt-ax82u': asset('asus-rt-ax82u', 'https://www.asus.com'),
  'asus-rt-ax86u-pro': asset('asus-rt-ax86u-pro', 'https://www.asus.com'),
  'asus-rt-be58u': asset('asus-rt-be58u', 'https://www.asus.com'),
  'asus-rt-be88u': asset('asus-rt-be88u', 'https://www.asus.com'),
  'asus-rt-be96u': asset('asus-rt-be96u', 'https://www.asus.com'),
  'asus-tuf-gaming-ax4200': asset('asus-tuf-gaming-ax4200', 'https://www.asus.com'),
  'asus-zenwifi-bt10': asset('asus-zenwifi-bt10', 'https://www.asus.com'),
  'h3c-magic-nx15': asset('h3c-magic-nx15', 'https://www.h3c.com'),
  'h3c-magic-nx15000': asset('h3c-magic-nx15000', 'https://www.h3c.com'),
  'h3c-magic-nx30-pro': asset('h3c-magic-nx30-pro', 'https://www.h3c.com'),
  'h3c-magic-nx54-pro': asset('h3c-magic-nx54-pro', 'https://www.h3c.com'),
  'huawei-ax3': asset('huawei-ax3', 'https://consumer.huawei.com'),
  'huawei-ax6': asset('huawei-ax6', 'https://consumer.huawei.com'),
  'huawei-be3-pro': asset('huawei-be3-pro', 'https://consumer.huawei.com'),
  'huawei-be3-pro-25g': asset('huawei-be3-pro-25g', 'https://consumer.huawei.com'),
  'huawei-be7-pro': asset('huawei-be7-pro', 'https://consumer.huawei.com'),
  'huawei-q6': asset('huawei-q6', 'https://consumer.huawei.com'),
  'huawei-router-ax2-pro': asset('huawei-router-ax2-pro', 'https://consumer.huawei.com'),
  'huawei-router-be7-pro': asset('huawei-router-be7-pro', 'https://consumer.huawei.com'),
  'mercusys-ac12': asset('mercusys-ac12', 'https://www.mercusys.com'),
  'mercusys-halo-s12': asset('mercusys-halo-s12', 'https://www.mercusys.com'),
  'mercusys-mr50g': asset('mercusys-mr50g', 'https://www.mercusys.com'),
  'mercusys-mr70x': asset('mercusys-mr70x', 'https://www.mercusys.com'),
  'mikrotik-audience': asset('mikrotik-audience', 'https://mikrotik.com'),
  'mikrotik-cap-ac': asset('mikrotik-cap-ac', 'https://mikrotik.com'),
  'mikrotik-cap-ax': asset('mikrotik-cap-ax', 'https://mikrotik.com'),
  'mikrotik-hap-ac3': asset('mikrotik-hap-ac3', 'https://mikrotik.com'),
  'mikrotik-hap-ax3': asset('mikrotik-hap-ax3', 'https://mikrotik.com'),
  'mikrotik-rb5009': asset('mikrotik-rb5009', 'https://mikrotik.com'),
  'netgear-nighthawk-rax120': asset('netgear-nighthawk-rax120', 'https://www.netgear.com'),
  'netgear-nighthawk-rax70': asset('netgear-nighthawk-rax70', 'https://www.netgear.com'),
  'netgear-nighthawk-rs200': asset('netgear-nighthawk-rs200', 'https://www.netgear.com'),
  'netgear-nighthawk-rs500': asset('netgear-nighthawk-rs500', 'https://www.netgear.com'),
  'netgear-nighthawk-rs700s': asset('netgear-nighthawk-rs700s', 'https://www.netgear.com'),
  'tp-link-archer-ax1800': asset('tp-link-archer-ax1800', 'https://www.tp-link.com'),
  'tp-link-archer-ax3000': asset('tp-link-archer-ax3000', 'https://www.tp-link.com'),
  'tp-link-archer-ax3200': asset('tp-link-archer-ax3200', 'https://www.tp-link.com'),
  'tp-link-archer-ax6000': asset('tp-link-archer-ax6000', 'https://www.tp-link.com'),
  'tp-link-archer-ax72-pro': asset('tp-link-archer-ax72-pro', 'https://www.tp-link.com'),
  'tp-link-archer-ax73': asset('tp-link-archer-ax73', 'https://www.tp-link.com'),
  'tp-link-archer-be3600': asset('tp-link-archer-be3600', 'https://www.tp-link.com'),
  'tp-link-archer-be550': asset('tp-link-archer-be550', 'https://www.tp-link.com'),
  'tp-link-archer-be800': asset('tp-link-archer-be800', 'https://www.tp-link.com'),
  'tp-link-archer-be900': asset('tp-link-archer-be900', 'https://www.tp-link.com'),
  'tp-link-archer-c1200': asset('tp-link-archer-c1200', 'https://www.tp-link.com'),
  'tp-link-archer-c6': asset('tp-link-archer-c6', 'https://www.tp-link.com'),
  'tp-link-archer-c7': asset('tp-link-archer-c7', 'https://www.tp-link.com'),
  'tp-link-archer-c80': asset('tp-link-archer-c80', 'https://www.tp-link.com'),
  'tp-link-deco-be65': asset('tp-link-deco-be65', 'https://www.tp-link.com'),
  'tp-link-deco-be75': asset('tp-link-deco-be75', 'https://www.tp-link.com'),
  'tp-link-deco-be85': asset('tp-link-deco-be85', 'https://www.tp-link.com'),
  'tp-link-deco-m9-plus': asset('tp-link-deco-m9-plus', 'https://www.tp-link.com'),
  'tp-link-deco-x50': asset('tp-link-deco-x50', 'https://www.tp-link.com'),
  'tp-link-deco-x60': asset('tp-link-deco-x60', 'https://www.tp-link.com'),
  'tp-link-deco-xe75': asset('tp-link-deco-xe75', 'https://www.tp-link.com'),
  'ubiquiti-dream-machine': asset('ubiquiti-dream-machine', 'https://store.ui.com'),
  'ubiquiti-edgerouter-x': asset('ubiquiti-edgerouter-x', 'https://store.ui.com'),
  'ubiquiti-u7-pro': asset('ubiquiti-u7-pro', 'https://store.ui.com'),
  'ubiquiti-u7-pro-max': asset('ubiquiti-u7-pro-max', 'https://store.ui.com'),
  'ubiquiti-udm-pro': asset('ubiquiti-udm-pro', 'https://store.ui.com'),
  'ubiquiti-unifi-dream-router': asset('ubiquiti-unifi-dream-router', 'https://store.ui.com'),
};

export function hasRouterImage(routerId: string): boolean {
  return Boolean(routerImageMap[routerId]?.url);
}
