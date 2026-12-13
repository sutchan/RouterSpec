// Filename: app/lib/i18n/zh-Hant/brand-detail.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 品牌詳情頁專用詞條，與品牌庫列表頁共用 brandDirectory 的通用命名
export const zhHantBrandDetail: NestedTranslations = {
  brandDetail: {
    eyebrow: '路由器品牌 · {brand}',
    headingModels: '{brand}路由器大全',
    headingProfile: '{brand}路由器品牌檔案',
    introModels:
      'RouterSpec 收錄 {brand} {count} 款路由器，涵蓋 {wifi7} 款 WiFi 7 與 {wifi6} 款 WiFi 6。可依發佈時間查看機型，逐台核對 CPU、記憶體、埠與參考價。',
    introEmpty:
      '{brand} 目前尚無在庫機型。本頁保留品牌定位、成立年份與官方渠道，便於後續補錄與檢索。',
    statsLabel: '品牌資料概覽',
    statModels: '在庫機型',
    statWifi7: 'WiFi 7',
    statLatest: '最新發佈',
    statFounded: '成立年份',
    unknown: '待考',
    profileTitle: '品牌定位與背景',
    factHq: '總部',
    factFounded: '成立',
    factOfficial: '官網',
    visitOfficial: '造訪官網',
    factScale: '資料規模',
    modelsCount: '{count} 款',
    modelsTitle: '{brand}路由器機型',
    modelsDesc: '依發佈時間由新到舊排列，共 {count} 款；點擊卡片查看完整規格。',
    viewFiltered: '在篩選器中查看',
    faqTitle: '{brand}路由器常見問題',
    faqModelsQ: '{brand}有哪些路由器在庫？',
    faqModelsA:
      'RouterSpec 目前收錄 {brand} {count} 款路由器，其中 WiFi 7 {wifi7} 款、WiFi 6 {wifi6} 款，最新機型為 {latest}（{date}）。',
    faqEmptyA: 'RouterSpec 目前尚未收錄 {brand} 的在庫機型，品牌檔案僅用於介紹品牌定位與官方渠道。',
    faqPositionQ: '{brand}路由器的品牌定位是什麼？',
    faqSpecsQ: '{brand}路由器的參數如何核對？',
    faqSpecsA:
      '參數優先取自 {brand} 官網與官方規格頁，價格區間為發佈時參考值；購買前請以官網最新資訊為準。',
    relatedTitle: '繼續瀏覽',
    allBrands: '全部品牌',
    allRouters: '路由器大全',
    compare: '參數對比',
    logoAlt: '{brand} 品牌標誌',
  },
};
