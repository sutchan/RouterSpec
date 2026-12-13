// Filename: app/lib/i18n/zh/part-a.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// zh 语言包第 1 部分，按命名空间拆分以控制单文件行数
export const zhPartA: NestedTranslations = {
  nav: {
    home: '首页',
    mobileNav: '主导航',
    allRouters: '所有路由器',
    brands: '品牌',
    compare: '对比',
    usage: '使用说明',
    disclaimer: '免责声明',
  },
  lang: {
    en: 'English',
    zh: '中文',
    zhHant: '繁體中文',
  },
  hero: {
    badge: '支持 {count} 款路由器，涵盖 {brands} 个品牌',
    title: '路由器参数查询与对比',
    subtitle:
      '专业的路由器硬件参数数据库。搜索品牌或型号，核对 CPU、内存、无线速率与 2.5G/10G 端口，再决定哪台值得买。',
    browse: '浏览数据',
    startCompare: '开始对比',
    searchPlaceholder: '搜索品牌、型号或 2.5G / 10G 端口',
    searchButton: '搜索',
    quickLabel: '热门筛选',
  },
  feature: {
    hardware: {
      title: '硬核参数',
      desc: '深入了解处理器架构、核心频率、内存大小及闪存类型',
    },
    wireless: {
      title: '无线规格',
      desc: 'WiFi 6/6E/7 标准对比，MIMO 配置与无线速率详解',
    },
    compare: {
      title: '性能对比',
      desc: '多款机型同屏对比，优劣势一目了然，拒绝选择困难',
    },
  },
  featured: {
    title: '2026 新收录',
    subtitle: '最新补入的 2026 年 WiFi 7 机型，覆盖 4 个品牌',
    viewAll: '查看全部',
  },
  brandShowcase: {
    title: '品牌精选',
    subtitle: '按在库机型数展示热门品牌，完整品牌库请查看全部品牌',
    viewAll: '查看全部品牌',
    brandCount: '{count} 个在库品牌',
    count: '{count} 款机型',
  },
  stats: {
    routers: '款路由器',
    brands: '个品牌',
    wifi7: '款 WiFi 7',
    images: '张官网图',
    updated: '数据更新于 {date}',
  },
  scenarios: {
    label: '按场景选',
    title: '从需求出发，而不是从参数表出发',
    subtitle: '先确定预算与使用场景，再去看 CPU、无线速率和端口。',
    wifi7: {
      title: 'WiFi 7 旗舰',
      desc: 'BE 系列、10G/2.5G 端口与 MLO',
      cta: '查看 {count} 款',
    },
    multigig: {
      title: '2.5G 入门',
      desc: '带 2.5G 网口的 AX / BE 机型',
      cta: '筛选 {count} 款',
    },
    mesh: {
      title: 'Mesh 组网',
      desc: '大户型、复式与多楼层覆盖',
      cta: '查找 {count} 款',
    },
    value: {
      title: 'WiFi 6 性价比',
      desc: '成熟标准，适合千兆宽带与预算敏感用户',
      cta: '查看 {count} 款',
    },
  },
  compareTeaser: {
    label: '关键差异',
    title: '同屏对比，先看这四项',
    subtitle: '以两款 2026 新机为例，CPU、无线速率、端口与价格差异一眼可见。',
    cta: '对比这两款',
    hint: '最多可同时对比 4 款',
  },
  faq: {
    label: '数据说明',
    title: '关于 RouterSpec',
    updated: '最近更新：{date}',
    q1: 'RouterSpec 是什么？',
    a1: 'RouterSpec 是开源的路由器硬件参数查询与对比平台，当前收录 {routers} 款机型、{brands} 个品牌，覆盖 WiFi 7/6E/6/5 与无 WiFi 的企业网关。',
    q2: '数据来自哪里？',
    a2: '优先采用厂商官网、官方规格书、官方商店与授权零售页；无法核实的参数标注为「官方未公布」，不使用 AI 图或近似型号冒充。',
    q3: '多久更新一次？',
    a3: '按新品发布与数据审计持续更新；最近一次更新为 {date}，会同步新增机型、修正参数与重建索引。',
    q4: '最多能对比几款？',
    a4: '最多 4 款同屏对比，支持复制含机型 ID 的链接分享；对比页会高亮差异项。',
    sources: '查看数据来源',
    usage: '使用说明',
  },
  whyChoose: {
    title: '为什么选择 RouterSpec？',
    subtitle: '我们提供最全面的路由器参数数据，帮助您做出明智的购买决策',
  },
  list: {
    title: '路由器大全：WiFi 7 / WiFi 6 机型参数查询',
    search: '搜索品牌或型号...',
    filter: '筛选',
    clearFilters: '清除筛选',
    sort: '排序',
    noResults: '未找到相关路由器',
    noResultsHint: '尝试调整搜索词或筛选条件',
    clearAll: '清除所有筛选',
    brand: '品牌',
    allBrands: '全部品牌',
    all: '全部',
    wifiStandard: 'WiFi 标准',
    page: '第',
    of: '页，共',
    prevPage: '上一页',
    nextPage: '下一页',
    totalPages: '页',
    intro:
      'RouterSpec 收录 {routers} 款路由器、{brands} 个品牌，其中 WiFi 7 {wifi7} 款、WiFi 6 {wifi6} 款。可按品牌、无线标准与型号检索，逐台核对 CPU、内存、闪存、无线速率与 2.5G/10G 端口。',
    resultCount: '共 {count} 款路由器，按品牌或 WiFi 标准筛选',
    showing: '显示 {start} - {end} 共 {total} 个结果',
  },
  sort: {
    date: '发布时间',
    price: '价格',
    model: '型号',
    asc: '升序',
    desc: '降序',
  },
  card: {
    viewDetails: '查看详情',
    addToCompare: '添加对比',
    removeFromCompare: '移除对比',
    quickView: '快速预览',
  },
  modal: {
    viewFullDetails: '查看完整详情',
    close: '关闭',
  },
  detail: {
    backToList: '返回列表',
    buyNow: '购买链接',
    share: '分享',
    specs: '详细参数',
    reviews: '用户评价',
    statusActive: '在售',
    statusDiscontinued: '已停产',
    officialSite: '官方网站',
  },
};
