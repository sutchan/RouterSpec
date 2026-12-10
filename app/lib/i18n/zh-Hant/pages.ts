// Filename: app/lib/i18n/zh-Hant/pages.ts
// Version: v0.13.45

import type { NestedTranslations } from '../types';

// 資訊頁（關於 / 資料來源 / 隱私 / 條款）詞條
export const zhHantPages: NestedTranslations = {
  info: {
    updated: '最後更新：2026-12-10',
    tocLabel: '本頁導覽',
    relatedTitle: '繼續了解',
    browse: '瀏覽所有路由器',
    compare: '開啟比較頁',
    feedback: '在 GitHub 回報',
    about: {
      eyebrow: '關於專案',
      title: '關於 RouterSpec',
      subtitle: '一個獨立、開源、可核對的路由器硬體參數資料庫。',
      intro:
        'RouterSpec 已收錄 {routers} 款路由器與 {brands} 個品牌，把散落在官網與規格書中的參數整理成統一欄位，供查詢、篩選和同屏比較。',
      sections: {
        what: {
          title: '我們做什麼',
          body: '把處理器、記憶體、快閃記憶體、無線晶片、無線速率、連接埠、天線、協定、尺寸、重量、發布年份與價格區間整理成同一套欄位。列表支援搜尋、篩選和排序，詳情頁給出 16 行核心規格，最多 4 款機型可同屏比較。',
        },
        openSource: {
          title: '開源與維護',
          body: '程式碼、整理資料與變更記錄在 GitHub 公開，採用 MIT License。每次資料修訂都會寫入 CHANGELOG 與版本說明；機型圖存放於 Vercel Blob，建置與部署由 Vercel 完成。',
        },
        independence: {
          title: '獨立性',
          body: 'RouterSpec 不是任何品牌的官方網站，也不接受品牌付費排名。品牌名稱、商標和產品圖歸各自所有者，機型圖僅用於辨識產品，不代表推薦或背書。',
        },
        contact: {
          title: '回報與聯絡',
          body: '發現參數錯誤、缺圖或缺機型，請在 GitHub Issues 提交機型 ID、欄位、目前值、建議值和官網連結。涉及安全或隱私的問題也可走同一入口，並在標題中註明。',
        },
      },
    },
    sources: {
      eyebrow: '資料方法',
      title: '資料來源與核對方法',
      subtitle: '每條參數盡量回到品牌官網與官方資料；無法核對的記錄不編造。',
      intro:
        'RouterSpec 目前收錄 {routers} 款路由器。資料以品牌官網為主，官方新聞稿、官方商店與授權零售平台為輔，並保留可追溯的修訂記錄。',
      sections: {
        official: {
          title: '首選來源',
          body: '優先使用品牌官網的產品頁、規格書、官方新聞稿和官方商店。轉載型科技媒體只用於發現線索，不作為最終依據；同型號不同地區版本會分別核對。',
        },
        images: {
          title: '機型圖',
          body: '機型圖優先使用官網圖庫、官方新聞稿和官方商店的白底或透明底產品圖，統一匯出為 900×900 白底 WebP 並存入 Vercel Blob。缺少可確認圖片時回退品牌 Logo，不使用近似型號、拼接圖或 AI 生成圖。',
        },
        process: {
          title: '核對流程',
          body: '先確認型號全稱與地區版本，再逐項比對 CPU、記憶體、快閃記憶體、無線標準、頻段、連接埠與天線。官網前後矛盾時以最新產品頁為準，並在資料修訂記錄中保留變更原因。',
        },
        pricing: {
          title: '價格與年份',
          body: '價格是發布時或公開通路的參考區間，會隨地區和促銷變化，不構成報價；發布年份用於篩選與排序，不代表所有地區同步上市。',
        },
        corrections: {
          title: '糾錯機制',
          body: '糾錯請附官網產品頁連結與截圖。核對後會更新 data/routers.json、精簡索引、相關機型圖映射和版本說明；無法核對的記錄會刪除，而不是保留猜測值。',
        },
      },
    },
    privacy: {
      eyebrow: '隱私',
      title: '隱私政策',
      subtitle: '無需帳號；偏好留在瀏覽器，社群互動資料保存到伺服器。',
      intro:
        'RouterSpec 不要求註冊或登入，也不建立使用者輪廓。本頁說明網站會處理哪些資料、資料保存在哪裡，以及你可以如何控制它們。',
      sections: {
        collection: {
          title: '我們處理什麼',
          body: '本站不收集姓名、電子郵件、帳號或付款資訊。發布評價時，你主動填寫的暱稱、評分、留言會公開展示；按讚與評價還會使用瀏覽器產生的匿名識別碼，伺服器僅保存其不可逆雜湊，用於去重與防止洗版。託管平台為安全與維運可能短期記錄 IP、請求路徑和錯誤資訊，專案不將它們用於行銷或輪廓分析。',
        },
        storage: {
          title: '瀏覽器與伺服器儲存',
          body: '主題、語言、列表設定、比較清單和匿名互動識別碼保存在瀏覽器 LocalStorage，鍵名以 routerspec_ 開頭。按讚名單與評價內容經同源 API 寫入 Vercel Blob，以便跨瀏覽器共享；暱稱和留言屬於公開內容，請勿填寫隱私資訊。',
        },
        cookies: {
          title: 'Cookie 與追蹤',
          body: '網站自身不設定廣告、分析或跨站追蹤 Cookie，不接入第三方統計 SDK。託管與安全防護可能使用必要的技術 Cookie；清除瀏覽器資料即可移除本機狀態。',
        },
        thirdparty: {
          title: '第三方資源',
          body: '機型圖與社群互動資料由 Vercel Blob 提供或保存，相關請求會到達 Vercel 網域；GitHub 連結、Release 與 Issue 遵循 GitHub 自身隱私政策。本站無法控制這些外部網站。',
        },
        rights: {
          title: '你的控制權',
          body: '你可以在瀏覽器設定中檢視或清除 LocalStorage，也可以在詳情頁刪除自己發布的評價並取消按讚。清除網站資料會產生新的匿名識別碼；如需刪除伺服器舊評價，請先在頁面執行刪除。',
        },
      },
    },
    terms: {
      eyebrow: '使用條款',
      title: '使用條款',
      subtitle: '使用本站即表示同意以下條款；如不同意，請停止使用。',
      intro:
        '這些條款說明 RouterSpec 的許可範圍、合理使用界線與責任限制。它們適用於網站網頁、資料檔案和公開資料。',
      sections: {
        license: {
          title: '許可範圍',
          body: '專案程式碼採用 MIT License，允許使用、修改和再散布，但需保留著作權與許可聲明。專案整理的參數資料可在註明 RouterSpec 與統計日期的前提下引用；品牌名稱、商標和產品圖歸各所有者。',
        },
        attribution: {
          title: '引用與分享',
          body: '引用參數時請連結到對應機型頁或專案首頁，並註明資料可能隨官網更新。比較分享連結只包含機型 ID，不包含暱稱、評價或其他本機資料。',
        },
        acceptable: {
          title: '合理使用',
          body: '請勿透過自動化請求影響網站可用性，勿批量擷取後冒稱官方資料，勿移除著作權標識，勿將參數用於詐欺、誤導性行銷或虛假報價。',
        },
        availability: {
          title: '可用性與責任',
          body: '網站按現狀提供，可能因維護、託管或資料修訂而調整或中斷。參數與價格僅供參考，購買前請以品牌官網和實測為準；專案不對由此產生的間接損失承擔責任。',
        },
        changes: {
          title: '條款更新',
          body: '條款會隨功能、資料和合規要求更新，重要變更寫入 CHANGELOG 與版本說明。變更發布後繼續使用網站，視為接受更新後的條款。',
        },
      },
    },
  },
};
