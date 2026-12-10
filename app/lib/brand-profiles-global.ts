// Filename: app/lib/brand-profiles-global.ts
// Version: v0.13.49

import type { BrandProfile } from './brand-profile-types';

// 欧美家用与企业级品牌：补齐全屋 Mesh、硬件防火墙、运营商 Wi-Fi 与企业路由/安全网关
export const GLOBAL_BRAND_PROFILES: BrandProfile[] = [
  {
    slug: 'avm',
    brand: 'AVM',
    brandZh: 'AVM',
    origin: 'de',
    founded: 1986,
    website: 'https://avm.de',
    intro: {
      zh: 'AVM 是德国 FRITZ!Box 系列的生产商，产品覆盖 DSL、光纤与有线电视家庭网关、Mesh 与电话系统，在欧洲家宽市场普及率很高。其强项是网关、PBX 与家庭网络的一体化。',
      'zh-Hant':
        'AVM 是德國 FRITZ!Box 系列的生產商，產品涵蓋 DSL、光纖與有線電視家庭閘道、Mesh 與電話系統，在歐洲家寬市場普及率很高。其強項是閘道、PBX 與家庭網路的一體化。',
      en: 'AVM makes the FRITZ!Box family of DSL, fiber and cable home gateways, mesh systems and telephony products, with high penetration in European broadband. Its strength is integrating gateway, PBX and home networking functions.',
    },
  },
  {
    slug: 'firewalla',
    brand: 'Firewalla',
    brandZh: 'Firewalla',
    origin: 'us',
    founded: null,
    website: 'https://firewalla.com',
    intro: {
      zh: 'Firewalla 是美国硬件防火墙与网络可视化品牌，产品把防火墙、家长控制、流量洞察与 VPN 做成小型家用/小企业设备。它更接近“安全网关”而非传统无线路由。',
      'zh-Hant':
        'Firewalla 是美國硬體防火牆與網路可視化品牌，產品把防火牆、家長控制、流量洞察與 VPN 做成小型家用/小企業設備。它更接近「安全閘道」而非傳統無線路由。',
      en: 'Firewalla is a US hardware-firewall and network-visibility brand that packages firewalling, parental controls, traffic insight and VPN into compact home/SMB devices. It is closer to a security gateway than a conventional wireless router.',
    },
  },
  {
    slug: 'plume',
    brand: 'Plume',
    brandZh: 'Plume',
    origin: 'us',
    founded: null,
    website: 'https://www.plume.com',
    intro: {
      zh: 'Plume 是美国全屋 Mesh 与云管理 Wi-Fi 平台，主打运营商级部署、自适应 Wi-Fi 与订阅式家庭网络服务。其产品形态更偏“服务化网络”，硬件由运营商或零售渠道交付。',
      'zh-Hant':
        'Plume 是美國全屋 Mesh 與雲端管理 Wi-Fi 平台，主打營運商級部署、自適應 Wi-Fi 與訂閱式家庭網路服務。其產品形態更偏「服務化網路」，硬體由營運商或零售渠道交付。',
      en: 'Plume is a US whole-home mesh and cloud-managed Wi-Fi platform focused on carrier-grade deployments, adaptive Wi-Fi and subscription home-network services. Its model is service-led, with hardware delivered through operators or retail.',
    },
  },
  {
    slug: 'cisco',
    brand: 'Cisco',
    brandZh: '思科',
    origin: 'us',
    founded: 1984,
    website: 'https://www.cisco.com',
    intro: {
      zh: '思科是全球企业网与运营商网络的核心厂商，产品覆盖路由器、交换机、安全、SD-WAN 与数据中心网络。其 ISR、ASR 与 Catalyst 系列是企业和运营商网络的常见基线设备。',
      'zh-Hant':
        '思科是全球企業網與營運商網路的核心廠商，產品涵蓋路由器、交換機、安全、SD-WAN 與資料中心網路。其 ISR、ASR 與 Catalyst 系列是企業和營運商網路的常見基線設備。',
      en: 'Cisco is a core vendor for enterprise and carrier networking, covering routers, switches, security, SD-WAN and data-center networking. Its ISR, ASR and Catalyst families are common baselines in enterprise and service-provider networks.',
    },
  },
  {
    slug: 'aruba',
    brand: 'Aruba',
    brandZh: 'Aruba',
    origin: 'us',
    founded: 2000,
    website: 'https://www.arubanetworks.com',
    intro: {
      zh: 'Aruba 是 HPE 旗下的企业网络品牌，产品覆盖无线 AP、控制器、园区交换、边缘路由与云管理，广泛用于教育、医疗、酒店与大型园区。其定位是 Wi-Fi 优先的园区与边缘网络。',
      'zh-Hant':
        'Aruba 是 HPE 旗下的企業網路品牌，產品涵蓋無線 AP、控制器、園區交換、邊緣路由與雲端管理，廣泛用於教育、醫療、酒店與大型園區。其定位是 Wi-Fi 優先的園區與邊緣網路。',
      en: 'Aruba, part of HPE, covers wireless APs, controllers, campus switching, edge routing and cloud management for education, healthcare, hospitality and large campuses. It is positioned around Wi-Fi-first campus and edge networking.',
    },
  },
  {
    slug: 'juniper',
    brand: 'Juniper',
    brandZh: '瞻博',
    origin: 'us',
    founded: 1996,
    website: 'https://www.juniper.net',
    intro: {
      zh: '瞻博网络（Juniper）是全球运营商与企业路由的重要厂商，产品覆盖核心/边缘路由、SD-WAN、交换与安全。其 MX 与 SRX 系列常见于运营商骨干、企业出口与分支互联。',
      'zh-Hant':
        '瞻博網路（Juniper）是全球營運商與企業路由的重要廠商，產品涵蓋核心/邊緣路由、SD-WAN、交換與安全。其 MX 與 SRX 系列常見於營運商骨幹、企業出口與分支互聯。',
      en: 'Juniper is a major vendor of carrier and enterprise routing, covering core/edge routers, SD-WAN, switching and security. Its MX and SRX families are common in service-provider backbones, enterprise egress and branch interconnect.',
    },
  },
  {
    slug: 'fortinet',
    brand: 'Fortinet',
    brandZh: '飞塔',
    origin: 'us',
    founded: 2000,
    website: 'https://www.fortinet.com',
    intro: {
      zh: '飞塔（Fortinet）以 FortiGate 安全网关和 FortiOS 统一管理著称，产品覆盖防火墙、SD-WAN、无线与交换机。其思路是把路由、安全与分支互联整合到同一台设备与同一套策略中。',
      'zh-Hant':
        '飛塔（Fortinet）以 FortiGate 安全閘道和 FortiOS 統一管理著稱，產品涵蓋防火牆、SD-WAN、無線與交換機。其思路是把路由、安全與分支互聯整合到同一台設備與同一套策略中。',
      en: 'Fortinet is known for FortiGate security gateways and unified FortiOS management, spanning firewalls, SD-WAN, wireless and switching. Its model integrates routing, security and branch connectivity into one device and one policy set.',
    },
  },
  {
    slug: 'ruckus',
    brand: 'Ruckus',
    brandZh: 'Ruckus',
    origin: 'us',
    founded: 2004,
    website: 'https://www.ruckusnetworks.com',
    intro: {
      zh: 'Ruckus（现属 CommScope）是企业无线与园区网络品牌，以 BeamFlex 自适应天线和高密度 Wi-Fi 著称，产品覆盖室内外 AP、控制器与交换机，常见于酒店、教育、交通枢纽等场景。',
      'zh-Hant':
        'Ruckus（現屬 CommScope）是企業無線與園區網路品牌，以 BeamFlex 自適應天線和高密度 Wi-Fi 著稱，產品涵蓋室內外 AP、控制器與交換機，常見於酒店、教育、交通樞紐等場景。',
      en: 'Ruckus, now part of CommScope, is an enterprise wireless and campus networking brand known for BeamFlex adaptive antennas and high-density Wi-Fi, with indoor/outdoor APs, controllers and switches for hotels, education and transport hubs.',
    },
  },
];
