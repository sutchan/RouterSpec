// Filename: app/lib/brand-profiles-cn-enterprise.ts
// Version: v0.13.49

import type { BrandProfile } from './brand-profile-types';

// 国产企业级、商用与运营商终端品牌：补齐 SMB 行为管理、安全网关和家宽入户设备谱系
export const CN_ENTERPRISE_BRAND_PROFILES: BrandProfile[] = [
  {
    slug: 'maipu',
    brand: 'Maipu',
    brandZh: '迈普',
    origin: 'cn',
    founded: 1993,
    website: 'https://www.maipu.com.cn',
    intro: {
      zh: '迈普通信 1993 年创立于成都，是国内企业网老牌厂商，产品覆盖接入、汇聚、核心路由器与交换机，并深度参与金融、政务与运营商网络。2015 年起布局信创网络，强调国产核心元器件与国产操作系统。',
      'zh-Hant':
        '邁普通信 1993 年創立於成都，是國內企業網老牌廠商，產品涵蓋接入、匯聚、核心路由器與交換機，並深度參與金融、政務與營運商網路。2015 年起布局信創網路，強調國產核心元器件與國產作業系統。',
      en: 'Founded in Chengdu in 1993, Maipu is a veteran Chinese enterprise-networking vendor covering access, aggregation and core routers plus switches, with a strong footprint in finance, government and carrier networks. It has focused on domestic-core “xinchuang” networking since 2015.',
    },
  },
  {
    slug: 'dcn',
    brand: 'DCN',
    brandZh: '神州数码',
    origin: 'cn',
    founded: 1997,
    website: 'https://dcnetworks.com.cn',
    intro: {
      zh: 'DCN 是神州数码集团旗下的网络设备品牌，1997 年进入网络市场，产品线覆盖交换机、路由器、WLAN、安全与应用交付，服务政府、金融、教育、医疗等行业。2000 年推出首台路由器，是国产企业网的重要参与者。',
      'zh-Hant':
        'DCN 是神州數碼集團旗下的網路設備品牌，1997 年進入網路市場，產品線涵蓋交換機、路由器、WLAN、安全與應用交付，服務政府、金融、教育、醫療等行業。2000 年推出首台路由器，是國產企業網的重要參與者。',
      en: 'DCN is the networking brand of Digital China Group. It entered the networking market in 1997 and covers switches, routers, WLAN, security and application delivery for government, finance, education and healthcare. It shipped its first router in 2000.',
    },
  },
  {
    slug: 'feiyuxing',
    brand: 'Feiyuxing',
    brandZh: '飞鱼星',
    origin: 'cn',
    founded: null,
    website: 'http://www.adslr.com',
    intro: {
      zh: '飞鱼星是成都的 SMB 网络厂商，主打企业级无线路由、上网行为管理、PoE 交换与商业 Wi-Fi 覆盖，常见于酒店、学校、医院、连锁门店等场景。其产品思路是把路由、行为管理与无线覆盖打包成一体化方案。',
      'zh-Hant':
        '飛魚星是成都的 SMB 網路廠商，主打企業級無線路由、上網行為管理、PoE 交換與商業 Wi-Fi 覆蓋，常見於酒店、學校、醫院、連鎖門店等場景。其產品思路是把路由、行為管理與無線覆蓋打包成一體化解決方案。',
      en: 'Feiyuxing is a Chengdu SMB networking vendor focused on enterprise wireless routers, behavior management, PoE switching and commercial Wi-Fi coverage for hotels, schools, hospitals and chain stores. Its approach bundles routing, policy control and wireless coverage.',
    },
  },
  {
    slug: 'aite',
    brand: 'Aite',
    brandZh: '艾泰',
    origin: 'cn',
    founded: null,
    website: 'http://www.utt.com.cn',
    intro: {
      zh: '艾泰（UTT）是上海的中小企业网关厂商，HiPER 与进取系列覆盖多 WAN 路由、VPN、上网行为管理与无线控制，面向企业、酒店、连锁机构等场景。产品强调多线路接入与内网行为管理。',
      'zh-Hant':
        '艾泰（UTT）是上海的中小企業閘道廠商，HiPER 與進取系列涵蓋多 WAN 路由、VPN、上網行為管理與無線控制，面向企業、酒店、連鎖機構等場景。產品強調多線路接入與內網行為管理。',
      en: 'Aite (UTT) is a Shanghai SMB gateway vendor. Its HiPER and JinQu series cover multi-WAN routing, VPN, behavior management and wireless control for enterprises, hotels and chains, with an emphasis on multi-link access and internal policy control.',
    },
  },
  {
    slug: 'wayos',
    brand: 'WayOS',
    brandZh: '维盟',
    origin: 'cn',
    founded: null,
    website: 'https://www.wayos.com',
    intro: {
      zh: '维盟（WayOS）是深圳的网络方案厂商，以多 WAN 网关、智能流控、上网行为审计和智慧 Wi-Fi 见长，常见于网吧、酒店、连锁与园区网络。其产品把路由、认证、营销与审计能力集中在一台网关上。',
      'zh-Hant':
        '維盟（WayOS）是深圳的網路方案廠商，以多 WAN 閘道、智慧流控、上網行為稽核和智慧 Wi-Fi 見長，常見於網吧、酒店、連鎖與園區網路。其產品把路由、認證、行銷與稽核能力集中在一台閘道上。',
      en: 'WayOS is a Shenzhen networking-solutions vendor known for multi-WAN gateways, intelligent traffic control, behavior auditing and smart Wi-Fi, commonly used in internet cafés, hotels, chains and campuses. It consolidates routing, authentication, marketing and auditing in one gateway.',
    },
  },
  {
    slug: 'sangfor',
    brand: 'Sangfor',
    brandZh: '深信服',
    origin: 'cn',
    founded: 2000,
    website: 'https://www.sangfor.com.cn',
    intro: {
      zh: '深信服是深圳的安全与云计算厂商，核心产品包括下一代防火墙、上网行为管理、SD-WAN 与零信任。它并非纯路由器品牌，但在企业出口、安全网关与分支互联场景中，常与路由器一起被比较和选型。',
      'zh-Hant':
        '深信服是深圳的安全與雲端運算廠商，核心產品包括次世代防火牆、上網行為管理、SD-WAN 與零信任。它並非純路由器品牌，但在企業出口、安全閘道與分支互聯場景中，常與路由器一起被比較和選型。',
      en: 'Sangfor is a Shenzhen security and cloud vendor whose portfolio includes next-generation firewalls, behavior management, SD-WAN and zero trust. It is not a pure router brand, but is frequently compared with routers for enterprise egress, secure gateways and branch interconnect.',
    },
  },
  {
    slug: 'fiberhome',
    brand: 'FiberHome',
    brandZh: '烽火',
    origin: 'cn',
    founded: 1999,
    website: 'https://www.fiberhome.com',
    intro: {
      zh: '烽火通信是武汉的光通信巨头，家庭侧产品覆盖 ONT/光猫、智能网关、Wi-Fi 6 路由与 FTTR 全屋光宽带方案。其 SR1041 系列家用路由与运营商网关，是家宽入户设备的重要构成。',
      'zh-Hant':
        '烽火通信是武漢的光通訊巨頭，家庭側產品涵蓋 ONT/光貓、智慧閘道、Wi-Fi 6 路由與 FTTR 全屋光寬頻方案。其 SR1041 系列家用路由與營運商閘道，是家寬入戶設備的重要構成。',
      en: 'FiberHome is Wuhan’s optical-communications giant. Its home portfolio spans ONTs, smart gateways, Wi-Fi 6 routers and FTTR all-optical home broadband. The SR1041 router family and carrier gateways are key pieces of last-mile home equipment.',
    },
  },
  {
    slug: 'ty',
    brand: 'TY',
    brandZh: '天邑',
    origin: 'cn',
    founded: 2001,
    website: 'https://www.tianyisc.com',
    intro: {
      zh: '天邑股份（TY）位于成都大邑，是运营商光通信与无线终端供应商，产品包括光猫、家庭网关、Wi-Fi 6 路由与 FTTR 设备。2019 年进入无线路由市场，并通过运营商渠道批量交付 Wi-Fi 6 路由。',
      'zh-Hant':
        '天邑股份（TY）位於成都大邑，是營運商光通訊與無線終端供應商，產品包括光貓、家庭閘道、Wi-Fi 6 路由與 FTTR 設備。2019 年進入無線路由市場，並透過營運商渠道批量交付 Wi-Fi 6 路由。',
      en: 'TY (Sichuan Tianyi) is based in Dayi, Chengdu, and supplies optical and wireless terminals to carriers, including ONTs, home gateways, Wi-Fi 6 routers and FTTR equipment. It entered the router market in 2019 and shipped Wi-Fi 6 routers through carrier channels.',
    },
  },
  {
    slug: 'jiulian',
    brand: 'Unionman',
    brandZh: '九联',
    origin: 'cn',
    founded: 2001,
    website: 'https://www.unionman.com.cn',
    intro: {
      zh: '九联科技（Unionman）总部位于惠州，是运营商智能终端供应商，产品覆盖智能机顶盒、ONU/家庭网关、智能路由、FTTR 与 5G CPE。其路由产品主要面向运营商集采与家庭组网场景。',
      'zh-Hant':
        '九聯科技（Unionman）總部位於惠州，是營運商智慧終端供應商，產品涵蓋智慧機上盒、ONU/家庭閘道、智慧路由、FTTR 與 5G CPE。其路由產品主要面向營運商集採與家庭組網場景。',
      en: 'Unionman is based in Huizhou and supplies carrier smart terminals, including set-top boxes, ONUs/home gateways, smart routers, FTTR and 5G CPE. Its routers target carrier procurement and home networking.',
    },
  },
  {
    slug: 'skyworth',
    brand: 'Skyworth',
    brandZh: '创维',
    origin: 'cn',
    founded: 1988,
    website: 'https://www.skyworthdigital.com',
    intro: {
      zh: '创维数字是创维集团旗下的智能终端企业，家庭网络产品覆盖 GPON 家庭网关、Wi-Fi 6 路由与 FTTR Wi-Fi 7 主网关。其运营商定制网关常见于电信、联通、移动的家宽与全屋光宽方案。',
      'zh-Hant':
        '創維數字是創維集團旗下的智慧終端企業，家庭網路產品涵蓋 GPON 家庭閘道、Wi-Fi 6 路由與 FTTR Wi-Fi 7 主閘道。其營運商定製閘道常見於電信、聯通、移動的家寬與全屋光寬方案。',
      en: 'Skyworth Digital, part of Skyworth Group, makes smart terminals including GPON home gateways, Wi-Fi 6 routers and FTTR Wi-Fi 7 main gateways. Its carrier-customized gateways appear in China Telecom, Unicom and Mobile home-broadband deployments.',
    },
  },
  {
    slug: 'youhua',
    brand: 'Youhua',
    brandZh: '友华',
    origin: 'cn',
    founded: 2012,
    website: 'http://www.youhuatech.com',
    intro: {
      zh: '友华通信位于深圳，2012 年成立，专注运营商宽带终端与智能组网设备，产品包括无线路由、融合网关、政企网关与家庭云盒，覆盖国内四大运营商渠道。',
      'zh-Hant':
        '友華通信位於深圳，2012 年成立，專注營運商寬頻終端與智慧組網設備，產品包括無線路由、融合閘道、政企閘道與家庭雲盒，覆蓋國內四大營運商渠道。',
      en: 'Shenzhen-based Youhua, founded in 2012, focuses on carrier broadband terminals and smart networking equipment, including wireless routers, converged gateways, enterprise gateways and home cloud boxes across all four major Chinese carriers.',
    },
  },
];
