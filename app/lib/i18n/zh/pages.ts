// Filename: app/lib/i18n/zh/pages.ts
// Version: v0.13.45

import type { NestedTranslations } from '../types';

// 信息页（关于 / 数据来源 / 隐私 / 条款）词条，独立文件避免 part-b 继续膨胀
export const zhPages: NestedTranslations = {
  info: {
    updated: '最后更新：2026-12-10',
    tocLabel: '本页导航',
    relatedTitle: '继续了解',
    browse: '浏览所有路由器',
    compare: '打开对比页',
    feedback: '在 GitHub 反馈',
    about: {
      eyebrow: '关于项目',
      title: '关于 RouterSpec',
      subtitle: '一个独立、开源、可核对的路由器硬件参数数据库。',
      intro:
        'RouterSpec 已收录 {routers} 款路由器与 {brands} 个品牌，把散落在官网与规格书中的参数整理成统一字段，供查询、筛选和同屏对比。',
      sections: {
        what: {
          title: '我们做什么',
          body: '把处理器、内存、闪存、无线芯片、无线速率、端口、天线、协议、尺寸、重量、发布年份与价格区间整理成同一套字段。列表支持搜索、筛选和排序，详情页给出 16 行核心规格，最多 4 款机型可同屏对比。',
        },
        openSource: {
          title: '开源与维护',
          body: '代码、整理数据与变更记录在 GitHub 公开，采用 MIT License。每次数据修订都会写入 CHANGELOG 与版本说明；机型图存放于 Vercel Blob，构建与部署由 Vercel 完成。',
        },
        independence: {
          title: '独立性',
          body: 'RouterSpec 不是任何品牌的官方网站，也不接受厂商付费排名。品牌名称、商标和产品图归各自所有者，机型图仅用于识别产品，不代表推荐或背书。',
        },
        contact: {
          title: '反馈与联系',
          body: '发现参数错误、缺图或缺机型，请在 GitHub Issues 提交机型 ID、字段、当前值、建议值和官网链接。涉及安全或隐私的问题也可走同一入口，并在标题中注明。',
        },
      },
    },
    sources: {
      eyebrow: '数据方法',
      title: '数据来源与核对方法',
      subtitle: '每条参数尽量回到品牌官网与官方资料；无法核实的记录不编造。',
      intro:
        'RouterSpec 目前收录 {routers} 款路由器。数据以品牌官网为主，官方新闻稿、官方商店与授权零售平台为辅，并保留可追溯的修订记录。',
      sections: {
        official: {
          title: '首选来源',
          body: '优先使用品牌官网的产品页、规格书、官方新闻稿和官方商店。转载型科技媒体只用于发现线索，不作为最终依据；同型号不同地区版本会分别核对。',
        },
        images: {
          title: '机型图',
          body: '机型图优先使用官网图库、官方新闻稿和官方商店的白底或透明底产品图，统一导出为 900×900 白底 WebP 并存入 Vercel Blob。缺少可确认图片时回退品牌 Logo，不使用近似型号、拼接图或 AI 生成图。',
        },
        process: {
          title: '核对流程',
          body: '先确认型号全称与地区版本，再逐项比对 CPU、内存、闪存、无线标准、频段、端口与天线。官网前后矛盾时以最新产品页为准，并在数据修订记录中保留变更原因。',
        },
        pricing: {
          title: '价格与年份',
          body: '价格是发布时或公开渠道的参考区间，会随地区和促销变化，不构成报价；发布年份用于筛选与排序，不代表所有地区同步上市。',
        },
        corrections: {
          title: '纠错机制',
          body: '纠错请附官网产品页链接与截图。核实后会更新 data/routers.json、精简索引、相关机型图映射和版本说明；无法核实的记录会删除，而不是保留猜测值。',
        },
      },
    },
    privacy: {
      eyebrow: '隐私',
      title: '隐私政策',
      subtitle: '无需账号；偏好留在浏览器，社区互动数据保存到服务端。',
      intro:
        'RouterSpec 不要求注册或登录，也不建立用户画像。本页说明站点会处理哪些数据、数据保存在哪里，以及你可以如何控制它们。',
      sections: {
        collection: {
          title: '我们处理什么',
          body: '本站不收集姓名、邮箱、账号或支付信息。发布评价时，你主动填写的昵称、评分、评论会公开展示；点赞与评价还会使用浏览器生成的匿名标识，服务端仅保存其不可逆哈希，用于去重和防止刷屏。托管平台为安全与运维可能短期记录 IP、请求路径和错误信息，项目不将它们用于营销或画像。',
        },
        storage: {
          title: '浏览器与服务端存储',
          body: '主题、语言、列表设置、对比清单和匿名互动标识保存在浏览器 LocalStorage，键名以 routerspec_ 开头。点赞名单与评价内容经同源 API 写入 Vercel Blob，以便跨浏览器共享；昵称和评论属于公开内容，请勿填写隐私信息。',
        },
        cookies: {
          title: 'Cookie 与追踪',
          body: '站点自身不设置广告、分析或跨站追踪 Cookie，不接入第三方统计 SDK。托管与安全防护可能使用必要的技术 Cookie；清除浏览器数据即可移除本地状态。',
        },
        thirdparty: {
          title: '第三方资源',
          body: '机型图与社区互动数据由 Vercel Blob 提供或保存，相关请求会到达 Vercel 域名；GitHub 链接、Release 与 Issue 遵循 GitHub 自身隐私政策。本站无法控制这些外部站点。',
        },
        rights: {
          title: '你的控制权',
          body: '你可以在浏览器设置中查看或清除 LocalStorage，也可以在详情页删除自己发布的评价并取消点赞。清除站点数据会生成新的匿名标识；如需删除服务端旧评价，请先在页面执行删除。',
        },
      },
    },
    terms: {
      eyebrow: '使用条款',
      title: '使用条款',
      subtitle: '使用本站即表示同意以下条款；如不同意，请停止使用。',
      intro:
        '这些条款说明 RouterSpec 的许可范围、合理使用边界与责任限制。它们适用于站点页面、数据文件和公开文档。',
      sections: {
        license: {
          title: '许可范围',
          body: '项目代码采用 MIT License，允许使用、修改和再分发，但需保留版权与许可声明。项目整理的参数数据可在注明 RouterSpec 与统计日期的前提下引用；品牌名称、商标和产品图归各所有者。',
        },
        attribution: {
          title: '引用与分享',
          body: '引用参数时请链接到对应机型页或项目主页，并注明数据可能随官网更新。对比分享链接只包含机型 ID，不包含昵称、评价或其他本地数据。',
        },
        acceptable: {
          title: '合理使用',
          body: '请勿通过自动化请求影响站点可用性，勿批量抓取后冒充官方数据，勿移除版权标识，勿将参数用于欺诈、误导性营销或虚假报价。',
        },
        availability: {
          title: '可用性与责任',
          body: '站点按现状提供，可能因维护、托管或数据修订而调整或中断。参数与价格仅供参考，购买前请以品牌官网和实测为准；项目不对由此产生的间接损失承担责任。',
        },
        changes: {
          title: '条款更新',
          body: '条款会随功能、数据和合规要求更新，重要变更写入 CHANGELOG 与版本说明。变更发布后继续使用站点，视为接受更新后的条款。',
        },
      },
    },
  },
};
