// Filename: app/lib/i18n/zh/brand-detail.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 品牌详情页专用词条，与品牌库列表页共用 brandDirectory 的通用命名
export const zhBrandDetail: NestedTranslations = {
  brandDetail: {
    eyebrow: '路由器品牌 · {brand}',
    headingModels: '{brand}路由器大全',
    headingProfile: '{brand}路由器品牌档案',
    introModels:
      'RouterSpec 收录 {brand} {count} 款路由器，覆盖 {wifi7} 款 WiFi 7 与 {wifi6} 款 WiFi 6。可按发布时间查看机型，逐台核对 CPU、内存、端口与参考价。',
    introEmpty:
      '{brand} 当前暂无在库机型。本页保留品牌定位、成立年份与官方渠道，便于后续补录与检索。',
    statsLabel: '品牌数据概览',
    statModels: '在库机型',
    statWifi7: 'WiFi 7',
    statLatest: '最新发布',
    statFounded: '成立年份',
    unknown: '待考',
    profileTitle: '品牌定位与背景',
    factHq: '总部',
    factFounded: '成立',
    factOfficial: '官网',
    visitOfficial: '访问官网',
    factScale: '数据规模',
    modelsCount: '{count} 款',
    modelsTitle: '{brand}路由器机型',
    modelsDesc: '按发布时间从新到旧排列，共 {count} 款；点击卡片查看完整规格。',
    viewFiltered: '在筛选器中查看',
    faqTitle: '{brand}路由器常见问题',
    faqModelsQ: '{brand}有哪些路由器在库？',
    faqModelsA:
      'RouterSpec 当前收录 {brand} {count} 款路由器，其中 WiFi 7 {wifi7} 款、WiFi 6 {wifi6} 款，最新机型为 {latest}（{date}）。',
    faqEmptyA: 'RouterSpec 目前尚未收录 {brand} 的在库机型，品牌档案仅用于介绍品牌定位与官方渠道。',
    faqPositionQ: '{brand}路由器的品牌定位是什么？',
    faqSpecsQ: '{brand}路由器的参数如何核对？',
    faqSpecsA:
      '参数优先取自 {brand} 官网与官方规格页，价格区间为发布时参考值；购买前请以官网最新信息为准。',
    relatedTitle: '继续浏览',
    allBrands: '全部品牌',
    allRouters: '路由器大全',
    compare: '参数对比',
    logoAlt: '{brand} 品牌标志',
  },
};
