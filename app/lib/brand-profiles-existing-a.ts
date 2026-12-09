// Filename: app/lib/brand-profiles-existing-a.ts
// Version: v0.13.37

import type { BrandProfile } from './brand-profile-types';

// 在库品牌档案第 1 组，控制单文件行数
export const EXISTING_BRAND_PROFILES_A: BrandProfile[] = [
  {
    slug: 'asus',
    brand: 'ASUS',
    brandZh: '华硕',
    origin: 'tw',
    founded: 1989,
    website: 'https://www.asus.com/',
    intro: {
      zh: '华硕以 ROG、TUF 与 RT 系列覆盖发烧级、电竞与主流家用市场，AiMesh 组网与主板级网络调校是其鲜明标签。',
      'zh-Hant':
        '華碩以 ROG、TUF 與 RT 系列覆蓋發燒級、電競與主流家用市場，AiMesh 組網與主機板級網路調校是其鮮明標籤。',
      en: 'ASUS covers enthusiast, gaming and mainstream homes with ROG, TUF and RT lines; AiMesh networking and motherboard-grade tuning are its signatures.',
    },
  },
  {
    slug: 'tp-link',
    brand: 'TP-Link',
    brandZh: '普联',
    origin: 'cn',
    founded: 1996,
    website: 'https://www.tp-link.com/',
    intro: {
      zh: '普联以 Archer、Deco 与 Omada 覆盖从入门到 Mesh 的完整价位段，全球出货量大，是性价比与覆盖能力兼顾的代表品牌。',
      'zh-Hant':
        '普聯以 Archer、Deco 與 Omada 覆蓋從入門到 Mesh 的完整價位段，全球出貨量大，是性價比與覆蓋能力兼顧的代表品牌。',
      en: 'TP-Link covers the full range from entry models to mesh with Archer, Deco and Omada, combining broad retail reach with strong value.',
    },
  },
  {
    slug: 'xiaomi',
    brand: 'Xiaomi',
    brandZh: '小米',
    origin: 'cn',
    founded: 2010,
    website: 'https://www.mi.com/',
    intro: {
      zh: '小米路由器强调智能家居联动与高性价比，数字系列、Pro 与 AX/BE 系列覆盖从入门到 WiFi 7。',
      'zh-Hant':
        '小米路由器強調智慧家居連動與高性價比，數字系列、Pro 與 AX/BE 系列覆蓋從入門到 WiFi 7。',
      en: 'Xiaomi routers focus on smart-home integration and value, with numbered, Pro and AX/BE lines spanning entry models to WiFi 7.',
    },
  },
  {
    slug: 'redmi',
    brand: 'Redmi',
    brandZh: '红米',
    origin: 'cn',
    founded: 2013,
    website: 'https://www.mi.com/redmi',
    intro: {
      zh: '红米路由器主打入门价位与小米生态联动，常见 AX/BE 系列，适合预算有限但希望体验 WiFi 6/7 的用户。',
      'zh-Hant':
        '紅米路由器主打入門價位與小米生態連動，常見 AX/BE 系列，適合預算有限但希望體驗 WiFi 6/7 的使用者。',
      en: 'Redmi routers target entry budgets and Xiaomi ecosystem integration, with AX/BE models for buyers who want WiFi 6/7 at lower prices.',
    },
  },
  {
    slug: 'huawei',
    brand: 'Huawei',
    brandZh: '华为',
    origin: 'cn',
    founded: 1987,
    website: 'https://consumer.huawei.com/',
    intro: {
      zh: '华为路由以凌霄芯片、HarmonyOS Mesh 与移动网络协同见长，AX/BE 系列强调穿墙覆盖与多设备协同。',
      'zh-Hant':
        '華為路由以凌霄晶片、HarmonyOS Mesh 與行動網路協同見長，AX/BE 系列強調穿牆覆蓋與多裝置協同。',
      en: 'Huawei routers highlight Lingxiao silicon, HarmonyOS mesh and mobile-network coordination, with AX/BE lines focused on coverage and multi-device use.',
    },
  },
  {
    slug: 'netgear',
    brand: 'Netgear',
    brandZh: '网件',
    origin: 'us',
    founded: 1996,
    website: 'https://www.netgear.com/',
    intro: {
      zh: '美国网件以 Nighthawk 夜鹰与 Orbi 系列覆盖电竞、高端家用与 Mesh，强调高吞吐与游戏加速。',
      'zh-Hant':
        '美國網件以 Nighthawk 夜鷹與 Orbi 系列覆蓋電競、高階家用與 Mesh，強調高吞吐與遊戲加速。',
      en: 'Netgear pairs Nighthawk gaming routers with Orbi mesh systems, targeting high throughput, low-latency play and premium home coverage.',
    },
  },
  {
    slug: 'linksys',
    brand: 'Linksys',
    brandZh: '领势',
    origin: 'us',
    founded: 1988,
    website: 'https://www.linksys.com/',
    intro: {
      zh: 'Linksys 以 Velop Mesh 与易用设置著称，适合追求稳定覆盖、不想折腾固件的家庭用户。',
      'zh-Hant':
        'Linksys 以 Velop Mesh 與易用設定著稱，適合追求穩定覆蓋、不想折騰韌體的家庭使用者。',
      en: 'Linksys is known for Velop mesh systems and simple setup, a good fit for homes that want stable coverage without custom firmware.',
    },
  },
  {
    slug: 'h3c',
    brand: 'H3C',
    brandZh: '新华三',
    origin: 'cn',
    founded: 2003,
    website: 'https://www.h3c.com/',
    intro: {
      zh: '新华三背靠企业级网络积累，Magic 系列把企业级稳定性下放到家用市场，覆盖 WiFi 6/7。',
      'zh-Hant':
        '新華三背靠企業級網路積累，Magic 系列把企業級穩定性下放到家用市場，覆蓋 WiFi 6/7。',
      en: 'H3C brings enterprise networking experience into the home with its Magic line, covering WiFi 6/7 with a stability-first approach.',
    },
  },
];
