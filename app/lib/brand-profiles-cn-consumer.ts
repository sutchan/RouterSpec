// Filename: app/lib/brand-profiles-cn-consumer.ts
// Version: v0.13.49

import type { BrandProfile } from './brand-profile-types';

// 国产消费级品牌：与已在库的 TP-Link/水星形成完整品牌谱系，并覆盖 OpenWrt、安全路由与边缘计算品类
export const CN_CONSUMER_BRAND_PROFILES: BrandProfile[] = [
  {
    slug: 'fast',
    brand: 'FAST',
    brandZh: '迅捷',
    origin: 'cn',
    founded: 2002,
    website: 'https://www.fastcom.com.cn',
    intro: {
      zh: '迅捷（FAST）是普联（TP-Link）体系下的入门级网络品牌，主打高性价比家用与 SOHO 设备，产品覆盖无线路由、交换机与光纤转发器。对预算敏感、需求基础的用户，它与 TP-Link、水星共同构成普联的完整产品梯度。',
      'zh-Hant':
        '迅捷（FAST）是普聯（TP-Link）體系下的入門級網路品牌，主打高性價比家用與 SOHO 設備，產品涵蓋無線路由、交換機與光纖轉發器。對預算敏感、需求基礎的使用者，它與 TP-Link、水星共同構成普聯的完整產品梯度。',
      en: 'FAST is the entry-level networking brand under the TP-Link group, focused on affordable home and SOHO routers, switches and fiber converters. It completes the TP-Link/Mercusys price ladder for budget-conscious buyers.',
    },
  },
  {
    slug: 'netcore',
    brand: 'netcore',
    brandZh: '磊科',
    origin: 'cn',
    founded: null,
    website: 'http://www.netcoretec.com',
    intro: {
      zh: '磊科（netcore）是深圳老牌数据通信厂商，产品覆盖家用无线路由、SMB 企业路由、交换与无线覆盖，并以 netis 等子品牌拓展海外市场。近年产品线已推进到 Wi-Fi 6 与 2.5G 网口。',
      'zh-Hant':
        '磊科（netcore）是深圳老牌資料通訊廠商，產品涵蓋家用無線路由、SMB 企業路由、交換與無線覆蓋，並以 netis 等子品牌拓展海外市場。近年產品線已推進到 Wi-Fi 6 與 2.5G 網口。',
      en: 'netcore is a long-established Shenzhen data-networking vendor covering home routers, SMB routers, switches and wireless coverage, with overseas sub-brands such as netis. Its recent lineup includes Wi-Fi 6 and 2.5G ports.',
    },
  },
  {
    slug: '360',
    brand: '360',
    brandZh: '360',
    origin: 'cn',
    founded: 2005,
    website: 'http://luyou.360.cn',
    intro: {
      zh: '360 安全路由以家庭防火墙为核心卖点，把恶意网址拦截、防蹭网、儿童上网保护与 APP 远程管理做进家用路由。它代表的是一条“安全能力优先”的消费级路由产品路线。',
      'zh-Hant':
        '360 安全路由以家庭防火牆為核心賣點，把惡意網址攔截、防蹭網、兒童上網保護與 APP 遠端管理做進家用路由。它代表的是一條「安全能力優先」的消費級路由產品路線。',
      en: '360 Security Router puts a home firewall at the center, bundling malicious-URL blocking, anti-leeching, parental controls and app-based remote management. It represents a security-first approach to consumer routers.',
    },
  },
  {
    slug: 'jd-cloud',
    brand: 'JD Cloud',
    brandZh: '京东云',
    origin: 'cn',
    founded: null,
    website: 'https://jdbox.jdcloud.com',
    intro: {
      zh: '京东云无线宝把路由器与轻 NAS、游戏加速和边缘计算增值服务结合，形成区别于传统家用路由的差异化品类。适合既需要家庭网络、又在意本地存储与增值收益的用户。',
      'zh-Hant':
        '京東雲無線寶把路由器與輕 NAS、遊戲加速和邊緣運算加值服務結合，形成區別於傳統家用路由的差異化品類。適合既需要家庭網路、又在意本地儲存與加值收益的使用者。',
      en: 'JD Cloud Wireless Treasure combines a router with light NAS, game acceleration and edge-computing services, creating a category distinct from conventional home routers. It suits users who want home networking plus local storage and value-added services.',
    },
  },
  {
    slug: 'glinet',
    brand: 'GL.iNet',
    brandZh: '广联智通',
    origin: 'cn',
    founded: null,
    website: 'https://www.gl-inet.com',
    intro: {
      zh: 'GL.iNet（广联智通）是深圳的 OpenWrt 生态代表品牌，产品覆盖便携旅行路由、4G/5G 路由、家用 Wi-Fi 路由与边缘计算网关。对软路由、远程办公和折腾类内容而言，它几乎是一个绕不开的选项。',
      'zh-Hant':
        'GL.iNet（廣聯智通）是深圳的 OpenWrt 生態代表品牌，產品涵蓋便攜旅行路由、4G/5G 路由、家用 Wi-Fi 路由與邊緣運算閘道。對軟路由、遠端辦公和折騰類內容而言，它幾乎是一個繞不開的選項。',
      en: 'GL.iNet is Shenzhen’s flagship OpenWrt ecosystem brand, spanning travel routers, 4G/5G routers, home Wi-Fi routers and edge-computing gateways. It is a default reference point for soft-router, remote-work and tinkering content.',
    },
  },
];
