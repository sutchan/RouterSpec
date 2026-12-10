// Filename: app/lib/i18n/zh-Hant/part-a.ts
// Version: v0.13.37

import type { NestedTranslations } from '../types';

// zh-Hant 语言包第 1 部分，按命名空间拆分以控制单文件行数
export const zhHantPartA: NestedTranslations = {
  nav: {
    home: '首頁',
    mobileNav: '主導覽',
    allRouters: '所有路由器',
    brands: '品牌',
    compare: '比較',
    usage: '使用說明',
    disclaimer: '免責聲明',
  },
  lang: {
    en: 'English',
    zh: '中文',
    zhHant: '繁體中文',
  },
  hero: {
    badge: '支援 {count} 款路由器，涵蓋 {brands} 個品牌',
    title: '路由器參數查詢與比較',
    subtitle:
      '專業的路由器硬體參數資料庫。查看CPU、記憶體、無線晶片方案，全方位比較，助你選出最強路由器',
    browse: '瀏覽資料',
    startCompare: '開始比較',
  },
  feature: {
    hardware: {
      title: '硬核參數',
      desc: '深入了解處理器架構、核心頻率、記憶體大小及閃存類型',
    },
    wireless: {
      title: '無線規格',
      desc: 'WiFi 6/6E/7 標準比較，MIMO 配置與無線速率詳解',
    },
    compare: {
      title: '性能比較',
      desc: '多款機型同屏比較，優劣势一目了然，拒絕選擇困難',
    },
  },
  featured: {
    title: '熱門機型',
    subtitle: '目前最受關注的高性能路由器',
    viewAll: '查看全部',
  },
  brandShowcase: {
    title: '品牌一覽',
    subtitle: '覆蓋主流路由器廠商，點擊直達對應品牌機型',
    viewAll: '查看全部品牌',
    brandCount: '{count} 個在庫品牌',
    count: '{count} 款機型',
  },
  stats: {
    routers: '款路由器',
    brands: '個品牌',
    params: '項參數',
    online: '線上查詢',
  },
  whyChoose: {
    title: '為什麼選擇 RouterSpec？',
    subtitle: '我們提供最全面的路由器參數資料，幫助您做出明智的購買決策',
  },
  list: {
    title: '路由器大全：WiFi 7 / WiFi 6 機型參數查詢',
    search: '搜尋品牌或型號...',
    filter: '篩選',
    clearFilters: '清除篩選',
    sort: '排序',
    noResults: '未找到相關路由器',
    noResultsHint: '嘗試調整搜尋詞或篩選條件',
    clearAll: '清除所有篩選',
    brand: '品牌',
    allBrands: '全部品牌',
    all: '全部',
    wifiStandard: 'WiFi 標準',
    page: '第',
    of: '頁，共',
    prevPage: '上一頁',
    nextPage: '下一頁',
    totalPages: '頁',
    resultCount: '共 {count} 款路由器，按品牌或 WiFi 標準篩選',
    showing: '顯示 {start} - {end} 共 {total} 個結果',
  },
  sort: {
    date: '發布時間',
    price: '價格',
    model: '型號',
    asc: '升序',
    desc: '降序',
  },
  card: {
    viewDetails: '查看詳細',
    addToCompare: '添加比較',
    removeFromCompare: '移除比較',
    quickView: '快速預覽',
  },
  modal: {
    viewFullDetails: '查看完整詳細',
    close: '關閉',
  },
  detail: {
    backToList: '返回清單',
    buyNow: '購買連結',
    share: '分享',
    specs: '詳細參數',
    reviews: '使用者評價',
    statusActive: '在售',
    statusDiscontinued: '已停產',
    officialSite: '官方網站',
  },
};
