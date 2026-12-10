// Filename: app/lib/i18n/zh/part-a.ts
// Version: v0.13.37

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
      '专业的路由器硬件参数数据库。查看CPU、内存、无线芯片方案，全方位对比，助你选出最强路由器',
    browse: '浏览数据',
    startCompare: '开始对比',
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
    title: '热门机型',
    subtitle: '当前最受关注的高性能路由器',
    viewAll: '查看全部',
  },
  brandShowcase: {
    title: '品牌一览',
    subtitle: '覆盖主流路由器厂商，点击直达对应品牌机型',
    viewAll: '查看全部品牌',
    brandCount: '{count} 个在库品牌',
    count: '{count} 款机型',
  },
  stats: {
    routers: '款路由器',
    brands: '个品牌',
    params: '项参数',
    online: '在线查询',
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
