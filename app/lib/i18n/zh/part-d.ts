// Filename: app/lib/i18n/zh/part-d.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 语言包第 4 部分：品牌库、404、主题、无障碍与错误页
export const zhPartD: NestedTranslations = {
  brandDirectory: {
    eyebrow: '品牌库',
    title: '路由器品牌介绍',
    subtitle: '从 {brands} 个品牌的定位、历史与代表系列出发，快速判断哪家厂商更适合你的网络需求。',
    intro:
      '已收录 {inData} 个品牌的 {routers} 款机型参数；另有 {watchlist} 个品牌已完成背景整理，机型正在核对官网资料。',
    indexLabel: '品牌索引',
    statBrands: '品牌档案',
    statInData: '已收录机型',
    statRouters: '款在库机型',
    sectionInData: '已在库品牌',
    sectionInDataDesc: '以下品牌已有可查询、可对比的机型参数，点击即可进入对应筛选结果。',
    sectionWatchlist: '持续收录品牌',
    sectionWatchlistDesc:
      '品牌背景已整理，机型参数尚未录入；可先查看品牌档案与官方渠道，后续逐步补录机型。',
    modelCount: '{count} 款在库机型',
    pending: '机型整理中',
    viewModels: '查看机型',
    viewProfile: '查看品牌档案',
    officialSite: '访问官网',
    founded: '成立于 {year}',
    foundedUnknown: '成立年份待考',
    originLabel: '总部/起源',
    origin: {
      cn: '中国',
      tw: '中国台湾',
      hk: '中国香港',
      us: '美国',
      lv: '拉脱维亚',
      de: '德国',
      jp: '日本',
      kr: '韩国',
    },
    note: '品牌介绍依据公开资料整理，产品与商标归各品牌所有；机型参数请以官网为准。',
    ctaTitle: '继续探索',
    ctaDesc: '按品牌筛选机型，或把候选路由器放进对比页逐项核对。',
  },
  notFound: {
    title: '404 - 页面未找到',
    message: '抱歉，您访问的页面不存在或已被移除。',
    backHome: '返回首页',
    backToList: '返回列表',
    routerNotFound: '未找到该路由器',
  },
  theme: {
    dark: '深色模式',
    light: '浅色模式',
    switchToDark: '切换到深色模式',
    switchToLight: '切换到浅色模式',
  },
  a11y: {
    skipToContent: '跳到内容',
    searchRouters: '搜索路由器',
    toggleMenu: '切换菜单',
    mobileNavigation: '移动端导航',
    mainNavigation: '主导航',
    breadcrumb: '面包屑导航',
    routerList: '路由器列表',
    clearSearch: '清除搜索',
    toggleSortOrder: '切换排序方向',
    notifications: '通知',
  },
  error: {
    title: '出了点问题',
    storage: '偏好保存失败，请检查浏览器存储设置。',
    message: '发生了意外错误，请重试。',
    reload: '刷新页面',
    retry: '重试',
    backHome: '返回首页',
  },
};
