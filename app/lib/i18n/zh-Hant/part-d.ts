// Filename: app/lib/i18n/zh-Hant/part-d.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 语言包第 4 部分：品牌库、404、主题、无障碍与错误页
export const zhHantPartD: NestedTranslations = {
  brandDirectory: {
    eyebrow: '品牌庫',
    title: '路由器品牌介紹',
    subtitle: '從 {brands} 個品牌的定位、歷史與代表系列出發，快速判斷哪家廠商更適合你的網路需求。',
    intro:
      '已收錄 {inData} 個品牌的 {routers} 款機型參數；另有 {watchlist} 個品牌已完成背景整理，機型正在核對官網資料。',
    indexLabel: '品牌索引',
    statBrands: '品牌檔案',
    statInData: '已收錄機型',
    statRouters: '款在庫機型',
    sectionInData: '已在庫品牌',
    sectionInDataDesc: '以下品牌已有可查詢、可比較的機型參數，點擊即可進入對應篩選結果。',
    sectionWatchlist: '持續收錄品牌',
    sectionWatchlistDesc:
      '品牌背景已整理，機型參數尚未錄入；可先查看品牌檔案與官方管道，後續逐步補錄機型。',
    modelCount: '{count} 款在庫機型',
    pending: '機型整理中',
    viewModels: '查看機型',
    viewProfile: '查看品牌檔案',
    officialSite: '前往官網',
    founded: '成立於 {year}',
    foundedUnknown: '成立年份待考',
    originLabel: '總部/起源',
    origin: {
      cn: '中國',
      tw: '中國台灣',
      hk: '中國香港',
      us: '美國',
      lv: '拉脫維亞',
      de: '德國',
      jp: '日本',
      kr: '韓國',
    },
    note: '品牌介紹依據公開資料整理，產品與商標歸各品牌所有；機型參數請以官網為準。',
    ctaTitle: '繼續探索',
    ctaDesc: '按品牌篩選機型，或把候選路由器放進比較頁逐項核對。',
  },
  notFound: {
    title: '404 - 頁面未找到',
    message: '抱歉，您訪問的頁面不存在或已被移除。',
    backHome: '返回首頁',
    backToList: '返回清單',
    routerNotFound: '未找到該路由器',
  },
  theme: {
    dark: '深色模式',
    light: '淺色模式',
    switchToDark: '切換到深色模式',
    switchToLight: '切換到淺色模式',
  },
  a11y: {
    skipToContent: '跳到內容',
    searchRouters: '搜尋路由器',
    toggleMenu: '切換選單',
    mobileNavigation: '行動版導覽',
    mainNavigation: '主導覽',
    breadcrumb: '麵包屑導覽',
    routerList: '路由器清單',
    clearSearch: '清除搜尋',
    toggleSortOrder: '切換排序方向',
    notifications: '通知',
  },
  error: {
    title: '出了點問題',
    storage: '偏好儲存失敗，請檢查瀏覽器儲存設定。',
    message: '發生了意外錯誤，請重試。',
    reload: '刷新頁面',
    retry: '重試',
    backHome: '返回首頁',
  },
};
