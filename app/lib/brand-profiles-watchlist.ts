// Filename: app/lib/brand-profiles-watchlist.ts
// Version: v0.13.37

import type { BrandProfile } from './brand-profile-types';

// 已整理品牌背景、但机型参数尚未录入的品牌
export const WATCHLIST_BRAND_PROFILES: BrandProfile[] = [
  {
    slug: 'd-link',
    brand: 'D-Link',
    brandZh: '友讯',
    origin: 'tw',
    founded: 1986,
    website: 'https://www.dlink.com/',
    intro: {
      zh: '友讯是老牌网络设备厂商，DIR 系列覆盖家用与小型办公，产品线从 WiFi 5 延伸到 WiFi 6/7。',
      'zh-Hant':
        '友訊是老牌網路設備廠商，DIR 系列覆蓋家用與小型辦公，產品線從 WiFi 5 延伸到 WiFi 6/7。',
      en: 'D-Link is a long-established networking vendor; its DIR line spans home and small-office use, from WiFi 5 through WiFi 6/7.',
    },
  },
  {
    slug: 'zyxel',
    brand: 'Zyxel',
    brandZh: '合勤',
    origin: 'tw',
    founded: 1989,
    website: 'https://www.zyxel.com/',
    intro: {
      zh: '合勤专注运营商与中小企业网络，NBG/WS 系列以稳定、多 WAN 与集中管理见长。',
      'zh-Hant': '合勤專注電信商與中小企業網路，NBG/WS 系列以穩定、多 WAN 與集中管理見長。',
      en: 'Zyxel focuses on carrier and SMB networking; NBG/WS models are valued for stability, multi-WAN support and centralized management.',
    },
  },
  {
    slug: 'google-nest',
    brand: 'Google Nest',
    brandZh: '谷歌 Nest',
    origin: 'us',
    founded: 2014,
    website: 'https://store.google.com/category/google_nest',
    intro: {
      zh: 'Google Nest 以 Nest Wifi 系列切入家用 Mesh，强调简洁设置、Google Assistant 语音控制与美观外观。',
      'zh-Hant':
        'Google Nest 以 Nest Wifi 系列切入家用 Mesh，強調簡潔設定、Google Assistant 語音控制與美觀外觀。',
      en: 'Google Nest entered home mesh with Nest Wifi, emphasizing simple setup, Google Assistant voice control and clean industrial design.',
    },
  },
  {
    slug: 'amazon-eero',
    brand: 'Amazon eero',
    brandZh: '亚马逊 eero',
    origin: 'us',
    founded: 2014,
    website: 'https://eero.com/',
    intro: {
      zh: 'Amazon eero 主打极简 Mesh 组网与订阅式网络服务，适合追求即插即用和全屋覆盖的家庭。',
      'zh-Hant':
        'Amazon eero 主打極簡 Mesh 組網與訂閱式網路服務，適合追求即插即用和全屋覆蓋的家庭。',
      en: 'Amazon eero promotes minimalist mesh networking and subscription services, aimed at homes that want plug-and-play whole-home coverage.',
    },
  },
  {
    slug: 'synology',
    brand: 'Synology',
    brandZh: '群晖',
    origin: 'tw',
    founded: 2000,
    website: 'https://www.synology.com/',
    intro: {
      zh: '群晖以 NAS 生态闻名，路由器产品线结合 SRM 系统与 NAS 管理，适合已有群晖存储的用户。',
      'zh-Hant':
        '群暉以 NAS 生態聞名，路由器產品線結合 SRM 系統與 NAS 管理，適合已有群暉儲存的使用者。',
      en: 'Synology is known for NAS; its routers combine SRM with NAS management, a natural fit for homes already using Synology storage.',
    },
  },
];
