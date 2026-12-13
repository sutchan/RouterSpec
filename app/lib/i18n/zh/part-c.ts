// Filename: app/lib/i18n/zh/part-c.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 语言包第 3 部分：免责声明、设置、页脚与分享
export const zhPartC: NestedTranslations = {
  disclaimer: {
    title: '免责声明',
    subtitle: '请仔细阅读以下条款',
    accuracy: {
      title: '信息准确性',
      '1': 'RouterSpec 尽力确保所提供的路由器硬件参数信息的准确性和完整性，但不保证信息的绝对准确性。产品规格可能会随时间变化，我们建议在购买前通过官方渠道核实最新信息。',
      '2': '本网站展示的所有参数仅供参考，不构成任何购买建议或技术支持。因使用本网站信息而造成的任何损失，RouterSpec 不承担任何责任。',
    },
    thirdParty: {
      title: '第三方产品',
      '1': '本网站提及的所有产品名称、品牌、商标均归其各自所有者所有。RouterSpec 与这些公司没有任何关联或合作关系。',
      '2': '产品的图片、描述等内容仅用于展示目的，不代表我们对任何产品的认可或推荐。',
    },
    settings: {
      title: '应用设置',
      showModelImage: '商品型号主图',
      showModelImageDesc:
        '开启后，优先显示机型实拍图；未收录实拍图的机型回退为品牌 Logo（约 30% 尺寸）。关闭后统一显示中性占位图。',
      close: '关闭',
    },
    usage: {
      title: '网站使用',
      '1': 'RouterSpec 保留随时修改或中断网站服务的权利，无需提前通知。',
      '2': '我们不对因网站不可用而造成的任何损失负责。',
      '3': '用户使用本网站即表示同意上述条款。如有任何疑问，请通过 GitHub 联系我们。',
    },
    links: {
      title: '外部链接',
      '1': '本网站可能包含指向第三方网站的链接。这些链接仅为方便用户而提供，RouterSpec 不对这些外部网站的内容、隐私政策或做法承担任何责任。',
    },
    lastUpdated: '最后更新：2026年',
  },
  settings: {
    title: '应用设置',
    showModelImage: '商品型号主图',
    showModelImageDesc:
      '开启后，优先显示机型实拍图；未收录实拍图的机型回退为品牌 Logo（约 30% 尺寸）。关闭后统一显示中性占位图。',
    defaultSort: '默认排序',
    defaultSortDesc: '进入列表页时采用的排序方式。',
    pageSize: '每页数量',
    pageSizeDesc: '列表单次展示的路由器数量。',
    compactDensity: '紧凑密度',
    compactDensityDesc: '缩小卡片尺寸与间距，单位屏幕显示更多机型。',
    reduceMotion: '减少动画',
    reduceMotionDesc: '关闭过渡与交互动画，降低视觉干扰。',
    appearance: '外观',
    appearanceDesc: '选择应用的浅色或深色主题。',
    language: '语言',
    languageDesc: '设置界面显示语言。',
    close: '关闭',
  },
  toast: {
    compareAdded: '已添加对比',
    compareRemoved: '已移除对比',
    compareMax: '最多只能对比 4 款路由器',
    dismiss: '关闭',
  },
  footer: {
    description: '路由器硬件参数查询与对比工具，帮助你轻松找到适合的路由器。',
    github: 'GitHub',
    allRouters: '所有路由器',
    compareTool: '对比工具',
    copyright: '保留所有权利。',
    groups: {
      explore: '浏览',
      resources: '资源',
      about: '关于',
    },
    links: {
      about: '关于我们',
      privacy: '隐私政策',
      terms: '使用条款',
      sources: '数据来源',
      releases: '版本发布',
      repository: '开源仓库',
      issues: '问题反馈',
    },
    stats: {
      routers: '{count} 款路由器',
      brands: '{count} 个品牌',
      updating: '持续更新',
    },
  },
  share: {
    label: '分享',
    copied: '已复制',
    text1: '发现了一个专业的路由器硬件参数数据库，助你轻松选出合适的路由器。',
    text2: '想买路由器？这里有完整的硬件规格与同屏对比功能。',
    text3: '路由爱好者必备：CPU、内存、无线芯片方案，一应俱全。',
    failed: '复制失败，请检查浏览器剪贴板权限。',
  },
  comparison: {
    added: '已添加',
    clear: '清空',
    startCompare: '开始对比',
  },
};
