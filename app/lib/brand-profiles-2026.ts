// Filename: app/lib/brand-profiles-2026.ts
// Version: v0.13.38

import type { BrandProfile } from './brand-profile-types';

// 2026 年新增在库机型对应的品牌档案；单独成组，避免在库品牌文件继续膨胀
export const NEW_BRAND_PROFILES_2026: BrandProfile[] = [
  {
    slug: 'cudy',
    brand: 'Cudy',
    brandZh: '多酷',
    origin: 'cn',
    founded: 2018,
    website: 'https://www.cudy.com/',
    intro: {
      zh: 'Cudy（多酷）2018 年成立于深圳，主打高性价比家用与运营商网络设备，覆盖 WiFi 7 Mesh、OpenWrt 路由、4G/5G CPE、PoE 与交换机，并以开放固件和远程管理见长。',
      'zh-Hant':
        'Cudy（多酷）2018 年成立於深圳，主打高性價比家用與電信商網路設備，覆蓋 WiFi 7 Mesh、OpenWrt 路由、4G/5G CPE、PoE 與交換器，並以開放韌體和遠端管理見長。',
      en: 'Cudy was founded in Shenzhen in 2018 and focuses on value home and carrier networking, spanning Wi-Fi 7 mesh, OpenWrt routers, 4G/5G CPE, PoE and switches, with open firmware and remote management as differentiators.',
    },
  },
  {
    slug: 'acer',
    brand: 'Acer',
    brandZh: '宏碁',
    origin: 'tw',
    founded: 1976,
    website: 'https://www.acer.com/',
    intro: {
      zh: '宏碁 1976 年成立于台湾，Acer Connect 网络产品线覆盖 Predator 电竞路由、Ovia Mesh 与 5G CPE，主打简约设计、WiFi 7 与多节点覆盖。',
      'zh-Hant':
        '宏碁 1976 年成立於台灣，Acer Connect 網路產品線覆蓋 Predator 電競路由、Ovia Mesh 與 5G CPE，主打簡約設計、WiFi 7 與多節點覆蓋。',
      en: 'Acer, founded in Taiwan in 1976, sells networking under Acer Connect: Predator gaming routers, Ovia mesh systems and 5G CPE, with a focus on clean design, Wi-Fi 7 and multi-node coverage.',
    },
  },
  {
    slug: 'keenetic',
    brand: 'Keenetic',
    brandZh: '凯尼迪',
    origin: 'hk',
    founded: 2010,
    website: 'https://keenetic.com/',
    intro: {
      zh: 'Keenetic 2010 年成立于香港，2022 年在德国设立总部与研发中心；以 KeeneticOS 的模块化功能、VPN、多 WAN 与 DSL 支持见长，产品覆盖家用 Mesh、运营商定制与中小企业路由。',
      'zh-Hant':
        'Keenetic 2010 年成立於香港，2022 年在德國設立總部與研發中心；以 KeeneticOS 的模組化功能、VPN、多 WAN 與 DSL 支援見長，產品覆蓋家用 Mesh、電信商定製與中小企業路由。',
      en: 'Keenetic was founded in Hong Kong in 2010 and established its headquarters and R&D centre in Germany in 2022. KeeneticOS is known for modular features, VPN, multi-WAN and DSL support, covering home mesh, carrier custom builds and SMB routers.',
    },
  },
];
