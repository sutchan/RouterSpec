// Filename: app/lib/brand-profiles-asia.ts
// Version: v0.13.49

import type { BrandProfile } from './brand-profile-types';

// 台湾地区与日韩品牌：补齐多 WAN/VPN、企业无线和日韩家用路由生态
export const ASIA_BRAND_PROFILES: BrandProfile[] = [
  {
    slug: 'edimax',
    brand: 'EDIMAX',
    brandZh: '讯舟',
    origin: 'tw',
    founded: 1996,
    website: 'https://www.edimax.com',
    intro: {
      zh: '讯舟科技（EDIMAX）是台湾网络设备品牌，产品覆盖家用与 SMB 无线路由、无线 AP、网卡与工业网络，长期以出口市场为主。其定位偏向实用型网络连接与中小型组网。',
      'zh-Hant':
        '訊舟科技（EDIMAX）是台灣網路設備品牌，產品涵蓋家用與 SMB 無線路由、無線 AP、網卡與工業網路，長期以出口市場為主。其定位偏向實用型網路連接與中小型組網。',
      en: 'EDIMAX is a Taiwanese networking brand covering home and SMB wireless routers, access points, adapters and industrial networking, with a long export focus. It targets practical connectivity and small-network deployments.',
    },
  },
  {
    slug: 'draytek',
    brand: 'DrayTek',
    brandZh: '居易',
    origin: 'tw',
    founded: 1997,
    website: 'https://www.draytek.com',
    intro: {
      zh: '居易科技（DrayTek）以多 WAN 路由、VPN、防火墙与远程接入见长，广泛用于中小企业、分支机构和远程办公。其产品强调线路冗余、站点互联与集中管理，而非消费级参数堆料。',
      'zh-Hant':
        '居易科技（DrayTek）以多 WAN 路由、VPN、防火牆與遠端存取見長，廣泛用於中小企業、分支機構和遠端辦公。其產品強調線路備援、站點互聯與集中管理，而非消費級參數堆料。',
      en: 'DrayTek is known for multi-WAN routers, VPN, firewalls and remote access, widely used by SMBs, branch offices and remote workers. Its priorities are link redundancy, site interconnect and centralized management rather than consumer spec stacking.',
    },
  },
  {
    slug: 'engenius',
    brand: 'EnGenius',
    brandZh: '神准',
    origin: 'tw',
    founded: null,
    website: 'https://www.engeniustech.com',
    intro: {
      zh: '神准科技（EnGenius）是台湾企业无线与网络设备品牌，产品覆盖室内外无线 AP、Mesh、企业路由与 PoE 交换，面向园区、酒店、教育和小型 ISP 场景。',
      'zh-Hant':
        '神準科技（EnGenius）是台灣企業無線與網路設備品牌，產品涵蓋室內外無線 AP、Mesh、企業路由與 PoE 交換，面向園區、酒店、教育和小型 ISP 場景。',
      en: 'EnGenius is a Taiwanese enterprise wireless and networking brand covering indoor/outdoor APs, mesh, enterprise routers and PoE switches for campuses, hotels, education and small ISPs.',
    },
  },
  {
    slug: 'totolink',
    brand: 'TOTOLINK',
    brandZh: 'TOTOLINK',
    origin: 'kr',
    founded: null,
    website: 'https://www.totolink.net',
    intro: {
      zh: 'TOTOLINK 是韩国 EFM Networks 旗下的网络品牌，主打高性价比家用路由、无线扩展器与 AP，在东南亚等海外市场较为常见。它与韩国本土的 ipTIME 同属一个母公司体系。',
      'zh-Hant':
        'TOTOLINK 是韓國 EFM Networks 旗下的網路品牌，主打高性價比家用路由、無線擴展器與 AP，在東南亞等海外市場較為常見。它與韓國本土的 ipTIME 同屬一個母公司體系。',
      en: 'TOTOLINK is a networking brand of Korea’s EFM Networks, focused on affordable home routers, extenders and access points, with a visible presence in Southeast Asia and other export markets. It shares the EFM parent with Korea-focused ipTIME.',
    },
  },
  {
    slug: 'iptime',
    brand: 'ipTIME',
    brandZh: 'ipTIME',
    origin: 'kr',
    founded: null,
    website: 'https://www.iptime.com',
    intro: {
      zh: 'ipTIME 是韩国 EFM Networks 的本土家用网络品牌，产品覆盖无线路由、NAS、无线网卡与交换机，在韩国市场具有很高的家庭渗透率。其固件功能丰富，常被用于家庭存储与网络管理。',
      'zh-Hant':
        'ipTIME 是韓國 EFM Networks 的本土家用網路品牌，產品涵蓋無線路由、NAS、無線網卡與交換機，在韓國市場具有很高的家庭滲透率。其固件功能豐富，常被用於家庭儲存與網路管理。',
      en: 'ipTIME is EFM Networks’ Korea-focused home networking brand, spanning wireless routers, NAS, adapters and switches with high household penetration in Korea. Its feature-rich firmware is often used for home storage and network management.',
    },
  },
  {
    slug: 'buffalo',
    brand: 'Buffalo',
    brandZh: '巴比禄',
    origin: 'jp',
    founded: 1975,
    website: 'https://www.buffalo.jp',
    intro: {
      zh: '巴比禄（Buffalo）是日本老牌网络与存储厂商，产品覆盖家用路由、NAS、无线网卡与外设。其强项是把网络连接与家庭存储结合，在日本与部分海外市场有稳定用户群。',
      'zh-Hant':
        '巴比祿（Buffalo）是日本老牌網路與儲存廠商，產品涵蓋家用路由、NAS、無線網卡與外設。其強項是把網路連接與家庭儲存結合，在日本與部分海外市場有穩定使用者群。',
      en: 'Buffalo is a veteran Japanese networking and storage vendor covering home routers, NAS, wireless adapters and peripherals. Its strength is combining connectivity with home storage, with a loyal base in Japan and selected export markets.',
    },
  },
  {
    slug: 'elecom',
    brand: 'Elecom',
    brandZh: '宜丽客',
    origin: 'jp',
    founded: 1986,
    website: 'https://www.elecom.co.jp',
    intro: {
      zh: '宜丽客（Elecom）是日本消费电子与网络周边品牌，产品覆盖无线路由、AP、网卡、线材与桌面外设。其路由产品更多面向日本家庭与小型办公的日常连接需求。',
      'zh-Hant':
        '宜麗客（Elecom）是日本消費電子與網路周邊品牌，產品涵蓋無線路由、AP、網卡、線材與桌面外設。其路由產品更多面向日本家庭與小型辦公的日常連接需求。',
      en: 'Elecom is a Japanese consumer-electronics and networking-accessory brand covering routers, APs, adapters, cables and desk peripherals. Its routers mainly serve everyday home and small-office connectivity in Japan.',
    },
  },
];
