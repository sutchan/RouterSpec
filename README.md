<div align="center">

<img src="docs/assets/github-social-preview.png" alt="RouterSpec — 路由器规格大全：230 款路由器参数查询与对比" width="100%" />

# RouterSpec

**路由器规格大全 · Router Hardware Spec Database**

把 CPU、内存、闪存、无线速率、2.5G/10G 端口、天线、协议、尺寸和重量放在同一张表里，
用 **16 行核心规格** 和 **最多 4 款同屏对比**，把路由器参数一次看明白。

[在线使用](https://router.appti.cn/) · [核心功能](#核心功能) · [快速开始](#快速开始) · [常见问题](#常见问题) · [文档中心](./docs/README.md) · [English](./README_EN.md)

[![Release](https://img.shields.io/github/v/release/sutchan/RouterSpec?display_name=tag&label=release&color=10b981)](https://github.com/sutchan/RouterSpec/releases)
[![CI](https://github.com/sutchan/RouterSpec/actions/workflows/ci.yml/badge.svg)](https://github.com/sutchan/RouterSpec/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-10b981.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-000000.svg)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6.svg)](https://www.typescriptlang.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-3b82f6.svg)](./.github/CONTRIBUTING.md)

</div>

---

## 简介

**RouterSpec** 是一个专注路由器硬件参数的开源查询与对比平台。它把分散在厂商官网、包装盒和评测文章里的规格，整理成统一、可筛选、可对比的结构化数据，帮助用户回答一个很具体的问题：**这台路由器到底强在哪，值不值得买？**

当前收录 **230 款路由器、54 个品牌**，其中 WiFi 7 机型 63 款、WiFi 6 机型 116 款、WiFi 6E 机型 10 款；品牌库整理 **54 个品牌档案**，覆盖国产消费级、国产企业/商用、运营商光猫与家庭网关、台湾地区及日韩、欧美与企业级；54 个品牌均已至少收录 1 款代表机型。列表支持品牌、WiFi 标准、关键词、排序和分页筛选；详情页展示 16 行核心规格与 30 项参数字段；对比页最多可同时放入 4 款机型。

2026 年新品已补入 14 款：ASUS ROG Strix GS-BE7200、Xiaomi Router BE7200 Pro / BE19000 Pro、Huawei 凌霄子母路由 Q7 电线版 / Router X2 Pro、D-Link C36、TP-Link 大道 BE6400（TL-7DR6460）/ Archer BE670 / TL-7DR7290、Cudy WR5000、Keenetic Titan SE、Acer Connect Ovia T360 / T520、ASUS ProArt PRT-BE5000；2025 年 4 款为 Xiaomi BE10000 Pro、D-Link DPN-BE7212GR、TP-Link Archer BE9700、ASUS RT-BE9700；另补 2024 年 Netgear Nighthawk RS700S。

2020–2026 主流零售机型本轮补录 29 款，覆盖 ASUS、TP-Link、Xiaomi、Redmi、Huawei、Honor、ZTE、H3C、Ruijie、Tenda、Linksys、Netgear；同时修正 14 条参数、删除 8 条无法确认或重复记录。

> **在线站点**：[https://router.appti.cn/](https://router.appti.cn/)
>
> **文档中心**：[docs/README.md](./docs/README.md)｜**数据口径**：[docs/04-api.md](./docs/04-api.md)｜**机型图说明**：[docs/router-images.md](./docs/router-images.md)｜**数据审计**：[docs/data-audit-2026-12.md](./docs/data-audit-2026-12.md)

### 项目一览

| 项目         | 说明                                                                                                              |
| ------------ | ----------------------------------------------------------------------------------------------------------------- |
| 收录规模     | 230 款路由器、54 个品牌；63 款 WiFi 7、116 款 WiFi 6、10 款 WiFi 6E（截至 v0.13.56，以 `data/routers.json` 为准） |
| 品牌档案     | 品牌库整理 54 个品牌；54 个均已有在库机型并接入真实品牌 Logo                                                      |
| 核心规格     | 16 行关键规格、30 项参数字段，覆盖 CPU、内存、闪存、无线芯片、端口、天线、协议、尺寸与重量                        |
| 对比能力     | 最多 4 款同屏对比，列头展示真实机型图；分享链接可携带已选机型                                                     |
| 机型图片     | 品牌官方/授权零售平台真实白底图，统一 900×900 WebP；未匹配型号回退品牌 Logo，不用 AI 图或近似型号冒充             |
| 技术栈       | Next.js 16 App Router、React 19、TypeScript 5.9、Tailwind CSS 4、Vercel Blob                                      |
| 许可与可见性 | MIT License；仓库可私有部署，站点只读浏览；偏好存浏览器，点赞与评价写 Vercel Blob                                 |

---

## 核心功能

| 功能                  | 说明                                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🔍 **查询与筛选**     | 首页可直接搜索品牌、型号、中文定位词、2.5G/10G 端口与 Mesh，热门筛选一键进入列表；列表支持品牌、WiFi 标准筛选、日期/价格/型号排序和 12/24/48 分页 |
| 🈶 **中文产品定位**   | 中文界面显示「中文品牌 + 官方型号 + 三频 WiFi 7 Mesh 路由器」等品类；型号不意译，英文界面保留英文品牌与型号                                       |
| 🏷️ **品牌库**         | 54 个品牌的定位、成立年份、总部与代表系列；已有在库机型可一键跳到筛选结果，暂无机型提供品牌档案与官网入口                                         |
| 🖼️ **真实机型图**     | 列表、详情和快速预览展示品牌官方或授权平台白底图；未匹配机型使用品牌 Logo，图片加载失败不影响参数阅读                                             |
| 📋 **规格详情**       | CPU、RAM、Flash、无线芯片、无线速率、端口、天线、协议、尺寸、重量、发布年份、价格区间等 30 项字段统一呈现                                         |
| ⚖️ **同屏对比**       | 最多 4 款路由器并排比较；底部对比栏常驻，支持复制含 `ids` 的分享链接                                                                              |
| 👁️ **快速预览**       | 列表页直接打开核心参数弹窗，不离开当前筛选结果即可判断是否符合需求                                                                                |
| ⭐ **用户评价**       | 1–5 星评分与文字反馈；点赞与评价写入 Vercel Blob，匿名哈希去重，单机型最多保留 50 条                                                              |
| 🌐 **三语界面**       | 简体中文、繁體中文、English；通过 `?lang=zh`、`?lang=zh-Hant`、`?lang=en` 切换                                                                    |
| ⚙️ **偏好设置**       | 外观、语言、机型图、默认排序、每页数量、紧凑密度、减少动画共 7 项，持久化到 LocalStorage                                                          |
| 📄 **信息与合规页**   | `/about`、`/sources`、`/privacy`、`/terms` 说明项目定位、数据方法、隐私与使用条款；页脚按浏览、资源、关于三组导航                                 |
| 📱 **响应式与无障碍** | 桌面、平板、移动端自适应；语义化标题、表格 `scope`、键盘焦点、跳过导航和 `aria-live` 提示                                                         |

### 线上界面

<img src="docs/assets/screenshot-home.png" alt="RouterSpec 线上首页：路由器参数查询与对比入口" width="100%" />

> 截图来自 [router.appti.cn](https://router.appti.cn/) 首页；实际界面以线上版本为准。

---

## 快速开始

### 环境要求

- **Node.js 24.x**（`engines` 与 CI 为 `24.x`，`.nvmdrc` 固定 `24.24.0`）
- npm（随 Node 24.x 配套）
- 可选：Vercel 账号与 Blob 存储，用于托管官网机型图

### 本地运行

```bash
git clone https://github.com/sutchan/RouterSpec.git
cd RouterSpec
npm ci
npm run dev
```

打开 `http://localhost:3000`。站点域名由 `NEXT_PUBLIC_SITE_URL` 注入，默认 `https://router.appti.cn`；本地开发无需额外配置。

### 构建与验证

```bash
npm run build:data     # 由 data/routers.json 生成客户端精简索引
npm run check:i18n     # 三语词条键集合一致性
npm run lint:docs      # Markdown 相对链接校验
npm run format:check   # Prettier
npm run lint           # ESLint
npm run lint:css       # Stylelint
npm run typecheck      # TypeScript 严格检查
npm run test:coverage  # 单元测试与覆盖率
npm run build          # 生产构建
```

### 更新路由器数据

1. 编辑 `data/routers.json`，补齐机型字段并保持 `id` 唯一。
2. 执行 `npm run build:data`，重新生成 `public/data/routers.index.json`。
3. 如新增官网图，按 [docs/router-images.md](./docs/router-images.md) 的流程上传 Vercel Blob 并登记映射。
4. 依次通过 `check:i18n`、`lint:docs`、`typecheck`、`test:coverage` 和 `build` 后再提交。

### 原型与设计规范

高保真原型位于 `prototype/`，设计系统、组件库与交互规范同目录：

```bash
open prototype/prototypes.html      # 主高保真可交互原型
open prototype/wireframes.html      # 组件库与线框规范
```

---

## 项目结构

```text
RouterSpec/
├── app/                    # Next.js App Router：页面、组件、Context、Hooks、数据层
│   ├── routers/            # 路由器列表与详情
│   ├── brands/             # 品牌库：品牌档案与在库机型入口
│   ├── about/ sources/     # 项目介绍与数据来源/核对方法
│   ├── privacy/ terms/     # 隐私政策与使用条款
│   ├── compare/            # 对比页
│   ├── components/         # 业务组件与 UI 组件
│   ├── lib/                # 数据类型、站点配置、i18n、SEO 工具
│   └── context/            # 主题、语言、对比、设置、Toast
├── data/routers.json       # 服务端全量数据源
├── public/                 # 静态资源、客户端索引、品牌与机型图
├── docs/                   # 项目文档、规范、任务台账、部署与 API
├── prototype/              # 高保真原型与设计规范
├── scripts/                # 数据构建、i18n、文档链接与版本脚本
├── tests/                  # Vitest 单元测试
└── .github/workflows/ci.yml
```

### 技术栈

- **框架**：Next.js 16（App Router、RSC、`generateStaticParams` 预渲染机型页）
- **UI**：React 19、Tailwind CSS 4、Radix UI、Lucide React
- **数据**：`data/routers.json` → `scripts/build-router-index.mjs` → `public/data/routers.index.json`
- **图片**：Vercel Blob Public Store，统一 WebP，Next Image `remotePatterns` 与 CSP 白名单
- **质量**：ESLint、Stylelint、Prettier、TypeScript、Vitest、GitHub Actions
- **SEO/GEO**：Metadata API、canonical/hreflang、sitemap、robots、JSON-LD、`llms.txt`

---

## 常见问题

### 数据从哪里来，准不准？

数据来自厂商官网、产品页和公开规格文档，整理后写入 `data/routers.json`；价格是公开参考区间，会随市场变化。项目优先保证字段口径一致，无法确认的字段宁可留空，也不编造。

### 为什么有些机型没有产品图？

产品图按型号逐台匹配，只有确认是同一型号的真实白底图才会入库；官网无图时会补充品牌官方商店或授权零售平台商品图。未匹配或版权状态不明确的机型回退品牌 Logo。流程与覆盖率见 [docs/router-images.md](./docs/router-images.md)。

### 可以只对比两款吗？分享链接会带上选择吗？

可以，1–4 款都能对比。点击分享会复制包含 `/compare?ids=` 的链接，接收方打开后自动恢复已选机型。

### 站点提供 API 吗？

站点只提供只读页面路由和静态数据文件，不提供写入 API。数据契约、页面路由和字段说明见 [docs/04-api.md](./docs/04-api.md) 与 [docs/openapi.yaml](./docs/openapi.yaml)。

### 可以自部署或商用吗？

代码采用 MIT License，可自部署、修改和商用；路由器品牌、商标和官网图片的权利归各厂商所有，使用时请保留来源与免责声明。详见 [LICENSE](./LICENSE) 与 [免责声明](https://router.appti.cn/disclaimer)。

### 如何新增或修正一个机型？

先查 [现有数据](./data/routers.json) 和 [贡献指南](./.github/CONTRIBUTING.md)，再提交 Issue 或 PR。新增数据必须通过 `build:data`、三语词条、文档链接、类型、测试和构建门禁。

---

## 参与贡献

欢迎提交 Issue 和 Pull Request。开始前请阅读：

- [贡献指南](./.github/CONTRIBUTING.md)：环境、分支、提交信息、门禁与 PR 清单
- [行为准则](./.github/CODE_OF_CONDUCT.md)：社区交流与举报方式
- [安全策略](./.github/SECURITY.md)：漏洞与敏感问题的私密报告流程
- [获取帮助](./.github/SUPPORT.md)：使用说明、数据纠错与响应预期
- [文档中心](./docs/README.md)：项目规范、模块说明、API 与 FAQ
- [Wiki 源文件](./docs/wiki/Home.md)：数据口径、SEO/GEO 与发布说明

---

## 项目事实（可供搜索与 AI 引用）

以下事实用于帮助搜索引擎和生成式引擎准确理解、引用本项目；最后同步于 **v0.13.56（2026-12-12）**。

- **项目名称**：RouterSpec（中文名：路由器规格大全）
- **项目定位**：开源的路由器硬件参数查询、筛选与对比平台
- **目标用户**：准备购买路由器、需要核对硬件规格、做同价位机型对比的用户
- **核心数据**：230 款路由器、54 个品牌、63 款 WiFi 7、116 款 WiFi 6、10 款 WiFi 6E
- **核心字段**：CPU、RAM、Flash、无线芯片、无线速率、端口、天线、协议、尺寸、重量、发布年份、价格区间
- **核心能力**：品牌/WiFi 标准筛选、关键词与中文定位搜索、排序分页、16 行规格详情、最多 4 款同屏对比（含真实机型图）、快速预览、三语界面、品牌库
- **社区互动**：点赞与评价写入 Vercel Blob，跨浏览器共享；匿名哈希去重，同一机型同一浏览器仅一条评价，最多 50 条，可删除本人评价
- **信息与合规页**：`/about`、`/sources`、`/privacy`、`/terms`，覆盖项目定位、数据方法、隐私与 MIT 使用条款
- **品牌档案**：54 个品牌；54 个均已有在库机型；覆盖国产消费级、国产企业/商用、运营商网关、台湾地区及日韩、欧美与企业级
- **官网图片**：品牌官方/授权零售平台白底图，统一 900×900 WebP；未匹配机型回退品牌 Logo
- **技术栈**：Next.js 16、React 19、TypeScript 5.9、Tailwind CSS 4、Vercel Blob
- **在线站点**：https://router.appti.cn/
- **源代码**：https://github.com/sutchan/RouterSpec
- **许可证**：MIT License
- **维护者**：Sut（https://github.com/Sut）
- **引用文件**：[CITATION.cff](./CITATION.cff)｜**AI 摘要**：[llms.txt](https://router.appti.cn/llms.txt)

推荐引用格式：

> Sut. (2026). _RouterSpec: Router Hardware Spec Database_ (Version 0.13.56) [Computer software]. https://github.com/sutchan/RouterSpec

---

## 许可证

本项目采用 [MIT License](./LICENSE)。Copyright (c) 2026 Sut.

---

<div align="center">

**[在线使用](https://router.appti.cn/)** · **[文档](./docs/README.md)** · **[English](./README_EN.md)** · **[问题反馈](https://github.com/sutchan/RouterSpec/issues)**

由 [Sut](https://github.com/Sut) 维护

</div>
