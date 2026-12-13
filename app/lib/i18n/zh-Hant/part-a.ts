// Filename: app/lib/i18n/zh-Hant/part-a.ts
// Version: v0.13.56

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
      '專業的路由器硬體參數資料庫。搜尋品牌或型號，核對 CPU、記憶體、無線速率與 2.5G/10G 連接埠，再決定哪台值得買。',
    browse: '瀏覽資料',
    startCompare: '開始比較',
    searchPlaceholder: '搜尋品牌、型號或 2.5G / 10G 連接埠',
    searchButton: '搜尋',
    quickLabel: '熱門篩選',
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
    title: '2026 新收錄',
    subtitle: '最新補入的 2026 年 WiFi 7 機型，涵蓋 4 個品牌',
    viewAll: '查看全部',
  },
  brandShowcase: {
    title: '品牌精選',
    subtitle: '依在庫機型數展示熱門品牌，完整品牌庫請查看全部品牌',
    viewAll: '查看全部品牌',
    brandCount: '{count} 個在庫品牌',
    count: '{count} 款機型',
  },
  stats: {
    routers: '款路由器',
    brands: '個品牌',
    wifi7: '款 WiFi 7',
    images: '張官網圖',
    updated: '資料更新於 {date}',
  },
  scenarios: {
    label: '依場景選',
    title: '從需求出發，而不是從參數表出發',
    subtitle: '先確定預算與使用場景，再去看 CPU、無線速率和連接埠。',
    wifi7: {
      title: 'WiFi 7 旗艦',
      desc: 'BE 系列、10G/2.5G 連接埠與 MLO',
      cta: '查看 {count} 款',
    },
    multigig: {
      title: '2.5G 入門',
      desc: '帶 2.5G 連接埠的 AX / BE 機型',
      cta: '篩選 {count} 款',
    },
    mesh: {
      title: 'Mesh 組網',
      desc: '大戶型、複式與多樓層覆蓋',
      cta: '查找 {count} 款',
    },
    value: {
      title: 'WiFi 6 性價比',
      desc: '成熟標準，適合千兆寬頻與預算敏感使用者',
      cta: '查看 {count} 款',
    },
  },
  compareTeaser: {
    label: '關鍵差異',
    title: '同屏比較，先看這四項',
    subtitle: '以兩款 2026 新機為例，CPU、無線速率、連接埠與價格差異一眼可見。',
    cta: '比較這兩款',
    hint: '最多可同時比較 4 款',
  },
  faq: {
    label: '資料說明',
    title: '關於 RouterSpec',
    updated: '最近更新：{date}',
    q1: 'RouterSpec 是什麼？',
    a1: 'RouterSpec 是開源的路由器硬體參數查詢與比較平台，目前收錄 {routers} 款機型、{brands} 個品牌，涵蓋 WiFi 7/6E/6/5 與無 WiFi 的企業閘道。',
    q2: '資料來自哪裡？',
    a2: '優先採用廠商官網、官方規格書、官方商店與授權零售頁；無法核實的參數標註為「官方未公布」，不使用 AI 圖或近似型號冒充。',
    q3: '多久更新一次？',
    a3: '依新品發布與資料審計持續更新；最近一次更新為 {date}，會同步新增機型、修正參數與重建索引。',
    q4: '最多能比較幾款？',
    a4: '最多 4 款同屏比較，支援複製含機型 ID 的連結分享；比較頁會高亮差異項。',
    sources: '查看資料來源',
    usage: '使用說明',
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
    intro:
      'RouterSpec 收錄 {routers} 款路由器、{brands} 個品牌，其中 WiFi 7 {wifi7} 款、WiFi 6 {wifi6} 款。可依品牌、無線標準與型號檢索，逐台核對 CPU、記憶體、快閃記憶體、無線速率與 2.5G/10G 連接埠。',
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
