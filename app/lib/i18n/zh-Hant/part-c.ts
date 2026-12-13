// Filename: app/lib/i18n/zh-Hant/part-c.ts
// Version: v0.13.56

import type { NestedTranslations } from '../types';

// 语言包第 3 部分：免责声明、设置、页脚与分享
export const zhHantPartC: NestedTranslations = {
  disclaimer: {
    title: '免責聲明',
    subtitle: '請仔細閱讀以下條款',
    accuracy: {
      title: '資訊準確性',
      '1': 'RouterSpec 盡力確保所提供的路由器硬體參數資訊的準確性和完整性，但不保證資訊的絕對準確性。產品規格可能會隨時間變化，我們建議在購買前通過官方渠道核實最新資訊。',
      '2': '本網站展示的所有參數僅供參考，不構成任何購買建議或技術支援。因使用本網站資訊而造成的任何損失，RouterSpec 不承擔任何責任。',
    },
    thirdParty: {
      title: '第三方產品',
      '1': '本網站提及的所有產品名稱、品牌、商標均歸其各自所有者所有。RouterSpec 與這些公司没有任何關聯或合作關係。',
      '2': '產品的圖片、描述等內容僅用於展示目的，不代表我們對任何產品的認可或推薦。',
    },
    settings: {
      title: '應用設定',
      showModelImage: '商品型號主圖',
      showModelImageDesc:
        '開啟後，優先顯示機型實拍圖；未收錄實拍圖的機型回退為品牌 Logo（約 30% 尺寸）。關閉後統一顯示中性占位圖。',
      close: '關閉',
    },
    usage: {
      title: '網站使用',
      '1': 'RouterSpec 保留隨時修改或中斷網站服務的權利，無需提前通知。',
      '2': '我們不對因網站不可用而造成的任何損失負責。',
      '3': '使用者使用本網站即表示同意上述條款。如有任何疑問，請通過 GitHub 聯繫我們。',
    },
    links: {
      title: '外部連結',
      '1': '本網站可能包含指向第三方網站的連結。這些連結僅為方便使用者而提供，RouterSpec 不對這些外部網站的內容、隱私政策或做法承擔任何責任。',
    },
    lastUpdated: '最後更新：2026年',
  },
  settings: {
    title: '應用設定',
    showModelImage: '商品型號主圖',
    showModelImageDesc:
      '開啟後，優先顯示機型實拍圖；未收錄實拍圖的機型回退為品牌 Logo（約 30% 尺寸）。關閉後統一顯示中性占位圖。',
    defaultSort: '預設排序',
    defaultSortDesc: '進入清單頁時採用的排序方式。',
    pageSize: '每頁數量',
    pageSizeDesc: '清單單次展示的路由器數量。',
    compactDensity: '緊湊密度',
    compactDensityDesc: '縮小卡片尺寸與間距，單位屏幕顯示更多機型。',
    reduceMotion: '減少動畫',
    reduceMotionDesc: '關閉過渡與交互動畫，降低視覺干擾。',
    appearance: '外觀',
    appearanceDesc: '選擇應用的淺色或深色主題。',
    language: '語言',
    languageDesc: '設定介面顯示語言。',
    close: '關閉',
  },
  toast: {
    compareAdded: '已加入比較',
    compareRemoved: '已移除比較',
    compareMax: '最多只能比較 4 款路由器',
    dismiss: '關閉',
  },
  footer: {
    description: '路由器硬體參數查詢與比較工具，幫助你輕鬆找到適合的路由器。',
    github: 'GitHub',
    allRouters: '所有路由器',
    compareTool: '比較工具',
    copyright: '保留所有權利。',
    groups: {
      explore: '瀏覽',
      resources: '資源',
      about: '關於',
    },
    links: {
      about: '關於我們',
      privacy: '隱私政策',
      terms: '使用條款',
      sources: '資料來源',
      releases: '版本發佈',
      repository: '開源倉庫',
      issues: '問題回報',
    },
    stats: {
      routers: '{count} 款路由器',
      brands: '{count} 個品牌',
      updating: '持續更新',
    },
  },
  share: {
    label: '分享',
    copied: '已複製',
    text1: '發現了一個專業的路由器硬體參數資料庫，助你輕鬆選出合適的路由器。',
    text2: '想買路由器？這裡有完整的硬體規格與同屏比較功能。',
    text3: '路由愛好者必備：CPU、記憶體、無線晶片方案，一應俱全。',
    failed: '複製失敗，請檢查瀏覽器剪貼板權限。',
  },
  comparison: {
    added: '已加入',
    clear: '清空',
    startCompare: '開始比較',
  },
};
