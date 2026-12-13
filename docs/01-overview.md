# 01 项目概述

> 文档版本：`2.5`　|　对应代码版本：`v0.13.48`　|　最后同步：`2026-12-10`
> 事实来源：`package.json`、`app/`、`data/`、`public/data/`、`scripts/`；机型与品牌数量由 `app/lib/data.ts` 动态计算，**不在文档中硬编码**。

## 目录

1. [背景与问题](#1-背景与问题)
2. [目标与范围](#2-目标与范围)
3. [技术栈选型](#3-技术栈选型)
4. [架构设计](#4-架构设计)
5. [仓库结构](#5-仓库结构)
6. [关键设计决策](#6-关键设计决策)
7. [约束与规范](#7-约束与规范)
8. [变更记录](#8-变更记录)

---

## 1. 背景与问题

路由器选购高度依赖硬件参数（CPU、内存、闪存、无线芯片、网口配置等），但厂商官网参数分散、命名不统一、缺乏横向对比。通用电商页面侧重营销信息而非可比较的硬件字段，导致用户难以在预算内做出理性选择。

RouterSpec 以一个**静态数据驱动的内容站**解决该问题：将多品牌机型的硬件参数结构化，提供检索、筛选、排序、参数对比与详情页，并支持三语与无障碍访问。站点无服务端业务逻辑，全部数据来自仓库内的 JSON 文件，部署简单、可离线构建。

## 2. 目标与范围

| 维度   | 目标                                                                                                                          |
| ------ | ----------------------------------------------------------------------------------------------------------------------------- |
| 功能   | 参数查询、品牌/WiFi 标准筛选、关键词搜索、排序、分页、最多 4 款同屏对比、快速预览、详情页、品牌库、点赞与评价（服务端共享）   |
| 内容   | 机型与品牌数量以 `data/routers.json` 为准，`app/lib/data.ts` 计算；详情页展示 16 行核心规格（`app/components/spec-rows.tsx`） |
| 体验   | 三语（简体中文 / 繁体中文 / 英文）、深浅主题、响应式、键盘可达、`prefers-reduced-motion` 支持                                 |
| 工程   | CI 全链路门禁：依赖审计、数据一致性、i18n 对齐、文档链接、格式、ESLint、Stylelint、TypeScript、Vitest 与覆盖率、生产构建      |
| 非目标 | 用户账号体系、在线付款、实时价格抓取；偏好与对比集合留在浏览器，点赞/评价经匿名标识写入 Vercel Blob                           |

## 3. 技术栈选型

| 层       | 选型                                                        | 版本（以 `package.json` 为准）              | 选型理由                                                                     |
| -------- | ----------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------- |
| 框架     | Next.js（App Router）                                       | `16.4.5`                                    | RSC 默认服务端、路由约定、Metadata/SEO 内建、`output: 'standalone'` 便于部署 |
| UI 库    | React                                                       | `19.3.1`                                    | 与 Next 16 配套，支持 RSC 与最新 hooks 语义                                  |
| 语言     | TypeScript（strict）                                        | `5.9.3`                                     | 数据契约（30 字段全量 / 15 字段索引）需编译期校验                            |
| 样式     | Tailwind CSS + `@tailwindcss/postcss`                       | `4.3.5`                                     | 工具类驱动，配合 `tw-animate-css`；设计规范见 `prototype/design-system.md`   |
| 原子组件 | Radix UI（`dialog`/`dropdown-menu`/`slot`）+ CVA            | `^1.1.20` / `^2.1.21` / `^1.3.0` / `^0.7.1` | 无障碍基础（焦点管理、ARIA）由 Radix 保证，样式由 CVA + Tailwind 控制        |
| 图标     | lucide-react                                                | `^0.553.0`                                  | 轻量 SVG 图标，tree-shaking 友好                                             |
| 测试     | Vitest + jsdom + `@vitest/coverage-v8`                      | `5.1.0` / `31.0.0` / `5.1.0`                | lib / Hook / Context / 组件单测，V8 覆盖率，85% 门禁                         |
| 代码质量 | ESLint 9 + `eslint-config-next`、Stylelint 18、Prettier 3.9 | `9.39.1` / `16.4.5` / `18.0.0` / `3.9.10`   | 统一规范，提交前由 husky + lint-staged 执行                                  |
| 自动化   | husky + lint-staged                                         | `9.1.7` / `17.6.0`                          | 提交前门禁，CI 复验                                                          |
| 运行时   | Node.js                                                     | `24.24.0`                                   | `.nvmdrc`、`package.json engines` 与 CI 统一为同一 LTS 版本                  |

**未引入的组件与原因**：无数据库（数据为静态 JSON）、无后端框架（无写入需求）、无状态管理库（5 个 Context 足够）、无独立组件测试库（组件与 Hook 测试使用 React 19 内置 `act` + jsdom）。

## 4. 架构设计

### 4.1 分层总览

```mermaid
flowchart TB
  subgraph 数据层
    JSON["data/routers.json<br/>全量数据（服务端）"]
    IDX["public/data/routers.index.json<br/>精简索引（客户端）"]
    SCRIPT["scripts/build-router-index.mjs<br/>生成索引"]
  end
  JSON -->|构建期生成| SCRIPT --> IDX

  subgraph 服务端 RSC
    LAYOUT["layout.tsx<br/>Provider 树 + SEO + JSON-LD"]
    PAGES["page.tsx / routers/[id]/page.tsx<br/>sitemap.ts / robots.ts"]
    DATA["app/lib/data.ts<br/>全量读取 + 查询"]
  end
  JSON --> DATA --> PAGES

  subgraph 客户端（use client）
    CTX["5 个 Context<br/>主题/语言/设置/提示/对比"]
    HOOK["use-stored-state.ts<br/>SSR 默认值 → 挂载后恢复"]
    UI["组件树<br/>列表/详情/对比/评价/设置"]
    Q["router-query.ts<br/>筛选/排序/分页（纯函数）"]
  end
  IDX --> UI
  UI --> Q
  HOOK --> CTX --> UI

  PAGES --> LAYOUT --> UI
```

### 4.2 服务端 / 客户端数据边界（核心约束）

| 层     | 模块                   | 数据                 | 使用方                                     | 约束                                                                 |
| ------ | ---------------------- | -------------------- | ------------------------------------------ | -------------------------------------------------------------------- |
| 服务端 | `app/lib/data.ts`      | 全量 `routers.json`  | RSC（`layout.tsx`、详情页、`sitemap.ts`）  | **禁止被 `'use client'` 组件 import**，否则全量数据进入客户端 Bundle |
| 客户端 | `app/lib/summaries.ts` | `routers.index.json` | 客户端组件（列表、卡片、对比栏、快速预览） | 仅含 `RouterSummary` 的 15 个字段；字段变更需同步类型与生成脚本      |

索引由 `npm run build:data` 生成；CI 通过 `git diff --exit-code -- public/data/routers.index.json` 校验索引与源数据一致。

### 4.3 Hydration 模式

所有本地偏好经 `app/hooks/use-stored-state.ts` 处理：SSR 与首帧使用确定性默认值，`useEffect` 挂载后再从 LocalStorage 恢复；根布局 `<head>` 注入同步引导脚本先行设置 `dark`/`light` 与 `html lang`，`<html suppressHydrationWarning>` 兜底。禁止在渲染期直接读取 `localStorage`（详见 `docs/specs/storage/spec.md`）。

### 4.4 状态管理（5 个 Context）

| Context              | 职责                                   | 持久化键                        |
| -------------------- | -------------------------------------- | ------------------------------- |
| `ThemeContext`       | 深/浅主题                              | `routerspec_theme`              |
| `TranslationContext` | 三语切换与词条回退                     | `routerspec_locale`             |
| `SettingsContext`    | 展示类设置（主图/排序/每页/密度/动画） | `routerspec_settings`           |
| `ToastContext`       | 提示消息（不持久化）                   | —                               |
| `ComparisonContext`  | 对比集合（上限 `MAX_COMPARE_COUNT`）   | `routerspec_comparison_routers` |

评价与点赞不再写 LocalStorage：服务端用 Vercel Blob 按机型保存 `likes.json` 与 `reviews.json`，浏览器只保留匿名 `routerspec_viewer_id` 供服务端哈希去重。所有 LocalStorage 键统一前缀 `routerspec_`（`app/lib/constants.ts`）。

### 4.5 SEO 设计

- `app/layout.tsx` 定义 `metadataBase`、canonical、三语 `alternates.languages`（`zh` / `zh-Hant` / `en` / `x-default`）、OpenGraph 与 Twitter 卡片；域名由 `NEXT_PUBLIC_SITE_URL` 注入（默认 `https://router.appti.cn`），语言 URL 用 `?lang=` 表达。
- `app/routers/[id]/page.tsx` 通过 `generateMetadata` 生成机型级 title/description/keywords 与同语言集合的 alternates；未知 id 触发真实 404。
- `app/brands/page.tsx` 为品牌库生成独立 title/description/keywords、canonical、Open Graph 与 `CollectionPage` + `ItemList` JSON-LD，品牌数量由 `BRAND_PROFILES` 动态计算（当前 54 个）；`app/lib/brand-logos.ts` 将全部 54 个品牌映射到 `public/images/brands/` 下的透明 WebP Logo，新增品牌仍保留字母缩写兜底。
- `app/sitemap.ts` 生成静态页与详情页 URL，`lastModified` 取数据中最新机型年份；`app/robots.ts` 允许全站、禁止 `/api/`（当前无此路径）与 `/_next/`。
- `app/about|sources|privacy|terms/page.tsx` 复用 `InfoPage` 输出独立 title/description/canonical/Open Graph 与 `WebPage`/`AboutPage` + `BreadcrumbList` JSON-LD；正文由三语词条驱动，页脚按浏览、资源、关于三组导航链接到全部信息页。
- `app/components/json-ld/` 按站点、产品与通用工具拆分输出 WebSite / Organization / Product 结构化数据，所有 `<` 转义为 `\u003c` 防止提前闭合 script 标签。
- `next.config.ts` 统一注入安全响应头：`nosniff`、`DENY` 帧、`Referrer-Policy`、`Permissions-Policy`、HSTS 与 CSP（生产强制，开发 Report-Only，详见 [04 API](./04-api.md) §5.1）。

## 5. 仓库结构

```text
/（仓库根）
├── app/                      # Next.js App Router 应用
│   ├── layout.tsx            # 根布局：Provider 树、Header/Footer、JSON-LD、引导脚本
│   ├── page.tsx              # 首页（组合 home/ 各 section）
│   ├── not-found.tsx         # 404 页面
│   ├── robots.ts / sitemap.ts# SEO 元数据接口
│   ├── globals.css / styles/ # 全局样式与工具类
│   ├── compare/ routers/ brands/ usage/ disclaimer/  # 页面路由
│   ├── about/ sources/ privacy/ terms/               # 信息、数据方法与合规页
│   ├── components/           # 业务组件（home/、settings/、ui/ 子目录）
│   ├── context/ hooks/ lib/  # 状态、Hook、数据与纯函数
├── docs/                     # 本目录（规范、文档、任务）
├── data/                     # 全量数据源 routers.json（仅服务端 import，不对外暴露）
├── prototype/                # 设计规范与高保真原型（HTML）
├── public/                   # 静态资源（data/routers.index.json、images/、icon/logo/manifest）
├── scripts/                  # 版本同步、i18n 校验、索引生成、文档链接校验
├── tests/{lib,hooks,context,components}/  # Vitest 单测（纯逻辑 + Hook/Context/组件）
├── .github/workflows/ci.yml  # CI 门禁
└── package.json / tsconfig.json / next.config.ts / eslint|stylelint|prettier|lint-staged / vitest.config.ts
```

完整目录树见 [`project.md` §2](./project.md)。

## 6. 关键设计决策

| 决策                        | 理由                                      | 代价 / 备注                                                          |
| --------------------------- | ----------------------------------------- | -------------------------------------------------------------------- |
| 全量数据与精简索引分离      | 避免 211 KB 级全量 JSON 进入客户端 Bundle | 需生成脚本与 CI 一致性校验                                           |
| 服务端 RSC 渲染详情页       | SEO 友好、首屏无需客户端数据请求          | 详情页组件需遵守 RSC/客户端边界                                      |
| 本地持久化而非账号系统      | 无后端、部署简单、隐私友好                | 跨设备不同步、评论不共享；见 [FAQ](./06-faq.md)                      |
| 统一 `.page-container` 容器 | 全站宽度/居中/边距的单一来源              | 定义在 `app/styles/utilities.css`；与 Tailwind `max-w-7xl` 等价      |
| 筛选/排序/分页为纯函数      | 易测试（Vitest 覆盖）、与 UI 解耦         | 价格解析优先识别货币金额，边界用例见 `tests/lib/parse-price.test.ts` |
| 三语键集合强校验            | 防止部分语言文案缺失                      | `check:i18n` 为 CI 门禁；词条数动态，以命令输出为准                  |
| 无 API 层                   | 只读静态站，无写入/鉴权需求               | OpenAPI 仅描述可访问的 HTTP 资源与错误语义，见 [04](./04-api.md)     |

## 7. 约束与规范

- 版本号单一来源：`package.json`；升级用 `node scripts/update-version.js <ver>`（同步 app 头注释、README、原型版本戳；CHANGELOG 需手动新增小节）。
- 单文件行数上限 200 行（代码文件）；容器语义化 id；用户可见文案一律走 `t()`；UI 组件禁止直接读全量数据。
- 提交信息遵循 Conventional Commits；提交前 husky + lint-staged 自动格式化与 lint。
- 文档禁止硬编码机型/品牌数量；历史快照（`CHANGELOG.md`、`code-review-*.md`）禁止改写。

## 8. 变更记录

| 文档版本 | 日期       | 变更摘要                                                                                                                          |
| -------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1.0      | 2026-11-25 | 首次建立：背景、目标、技术栈选型、分层架构、数据边界、SEO、仓库结构、关键决策与约束                                               |
| 1.1      | 2026-11-29 | 同步 v0.13.28：修正三语 hreflang/价格解析/测试目录/数据体积等过时表述，补充安全头与统一容器说明                                   |
| 1.2      | 2026-12-02 | 同步 v0.13.29：生产域名改为 `router.appti.cn`；详情页改构建期 SSG；机型图接入 Vercel Blob                                         |
| 1.3      | 2026-12-07 | 同步 v0.13.32：更正 Tailwind 版本，补充产品图主导卡片与三语设置入口事实                                                           |
| 1.4      | 2026-12-09 | 同步 v0.13.37：功能范围与目录树加入 `/brands` 品牌库，补充品牌库 SEO 结构化数据说明                                               |
| 1.5      | 2026-12-09 | 同步 v0.13.38：数据规模扩至 187 款 19 品牌，补 2025–2026 机型与 3 个新品牌档案                                                    |
| 1.6      | 2026-12-09 | 同步 v0.13.39：真实产品图覆盖扩至 123/166（74.1%），图片来源口径补授权零售平台                                                    |
| 1.7      | 2026-12-09 | 同步 v0.13.40：品牌库接入 23 个全色 Logo，补充品牌识别资源与本地静态资源说明                                                      |
| 1.8      | 2026-12-09 | 同步 v0.13.41：对比页列头接入真实机型图，补齐图台尺寸边界与 `?ids=` 对比入口                                                      |
| 1.9      | 2026-12-09 | 同步 v0.13.42：真实机型图覆盖扩至 139/166（83.7%），补 Netgear、Linksys、小米/红米、荣耀与锐捷                                    |
| 2.0      | 2026-12-10 | 同步 v0.13.43：全量参数审计 187 款；修正 14 条、删除 8 条、新增 29 条；清理 3 个孤儿映射后有效 136/187（72.7%）                   |
| 2.1      | 2026-12-10 | 同步 v0.13.44：修复 MikroTik RB5009 主图，替换为官方产品图并改用 v2 Blob 对象                                                     |
| 2.2      | 2026-12-10 | 同步 v0.13.45：新增 `/about`、`/sources`、`/privacy`、`/terms` 信息页与三组页脚导航，补对应 SEO 与 JSON-LD                        |
| 2.3      | 2026-12-10 | 同步 v0.13.46：缺图机型的品牌 Logo 不再撑满图台，按约 30% 尺寸展示，覆盖列表、详情、对比与快速预览                                |
| 2.4      | 2026-12-10 | 同步 v0.13.47：列表翻页条改为页码 + 省略号结构，桌面显示完整页码，移动端用前后翻页与页码摘要                                      |
| 2.5      | 2026-12-10 | 同步 v0.13.48：点赞与评价改为 Vercel Blob 服务端共享，补匿名哈希去重、限流与 JSON 错误体                                          |
| 2.6      | 2026-12-10 | 同步 v0.13.49–v0.13.50：品牌档案 23→54；新增品牌全部补齐真实 Logo，品牌卡与索引图台放大，映射覆盖率 54/54                         |
| 2.7      | 2026-12-11 | 同步 v0.13.51：为 35 个零机型品牌补入代表机型，数据 187→222 款；54 个品牌全部有在库机型                                           |
| 2.8      | 2026-12-12 | 同步 v0.13.52：数据 222→230 款，新增 8 款 2025–2026 代表机型；纠正 4 条速率/内存数值与 3 条有线路由标准误标                       |
| 2.9      | 2026-12-12 | 首页重构为查询入口：搜索 + 快捷筛选 + 2026 新收录 + 场景入口 + 对比预览 + FAQ；补 ItemList/FAQPage 与列表 `?q=` / `?wifi=` 初始化 |
