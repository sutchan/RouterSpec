# 03 功能模块说明

> 文档版本：`2.6`　|　对应代码版本：`v0.13.48`　|　最后同步：`2026-12-10`
> 事实来源：`app/` 组件与 Context、`app/lib/` 纯函数。机型/品牌数量动态计算，不在文档中硬编码。

## 目录

1. [模块总览](#1-模块总览)
2. [首页展示模块](#2-首页展示模块)
3. [检索与列表模块](#3-检索与列表模块)
4. [详情与规格模块](#4-详情与规格模块)
5. [参数对比模块](#5-参数对比模块)
6. [用户评价模块](#6-用户评价模块)
7. [设置与偏好模块](#7-设置与偏好模块)
8. [三语与主题模块](#8-三语与主题模块)
9. [共享基础模块](#9-共享基础模块)
10. [品牌库模块](#10-品牌库模块)
11. [信息页与页脚模块](#11-信息页与页脚模块)
12. [变更记录](#12-变更记录)

---

## 1. 模块总览

```mermaid
flowchart LR
  USER[用户] --> HOME[首页]
  USER --> LIST[列表 /routers]
  LIST --> DETAIL[详情 /routers/:id]
  LIST --> QUICK[快速预览]
  LIST --> CMP[对比 /compare]
  DETAIL --> CMP
  CMP --> SHARE[分享链接]
  DETAIL --> REVIEW[评价]
  USER --> SETTINGS[设置面板]
  USER --> INFO[信息页 /about /sources /privacy /terms]
  SETTINGS --> CTX[Context + LocalStorage]
  CTX --> HOME
  CTX --> LIST
  CTX --> DETAIL
```

| 模块       | 入口            | 关键文件                                                                                                                                      | 状态来源                                |
| ---------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 首页       | `/`             | `app/page.tsx`、`components/home/*`                                                                                                           | 服务端数据 + 设置                       |
| 检索与列表 | `/routers`      | `routers/page.tsx`、`routers-content.tsx`、`use-router-list-state.ts`、`components/search-filters.tsx`、`sort-controls.tsx`、`pagination.tsx` | 客户端精简索引 + 本地查询状态           |
| 详情与规格 | `/routers/[id]` | `routers/[id]/page.tsx`、`router-detail-content.tsx`、`components/spec-table.tsx`                                                             | 服务端全量数据（RSC）                   |
| 品牌库     | `/brands`       | `brands/page.tsx`、`brands-content.tsx`、`brand-card.tsx`、`lib/brand-profiles*.ts`                                                           | 品牌档案 + 服务端机型计数               |
| 参数对比   | `/compare`      | `compare/*`、`components/comparison-bar.tsx`、`lib/compare-link.ts`、`quick-view-modal.tsx`                                                   | `ComparisonContext` + URL `?ids=`       |
| 用户评价   | 详情页内        | `components/reviews.tsx`、`components/reviews/*`、`hooks/use-router-engagement.ts`、`lib/engagement/*`                                        | Vercel Blob + 匿名浏览器标识            |
| 设置与偏好 | Header 齿轮     | `components/settings-dialog.tsx`、`settings/controls.tsx`、`SettingsContext`                                                                  | `routerspec_settings`                   |
| 信息与合规 | `/about` 等     | `components/info-page.tsx`、`info-page-content.tsx`、`footer-links.tsx`、`lib/info-page-config.ts`、`info-page-seo.ts`                        | 三语词条 + 静态 SEO                     |
| 三语与主题 | Header / 设置   | `TranslationContext`、`ThemeContext`、`lib/i18n/*`                                                                                            | `routerspec_locale`、`routerspec_theme` |
| 共享基础   | 全局            | `lib/router-query.ts`、`lib/parse-price.ts`、`lib/storage.ts`、`lib/site.ts`、`hooks/*`                                                       | —                                       |

## 2. 首页展示模块

**功能**：首页作为查询入口，包含 Hero 搜索（关键词 + WiFi 7 / WiFi 6 / 2.5G / 10G / Mesh 快捷词）、实时数据条、2026 新收录、按场景选、两款机型对比预览、品牌精选与数据说明 FAQ。

**关键逻辑**：`app/page.tsx`（RSC）组合 `components/home/*` 各 section；首页统计数据、精选机型、品牌 Top 15、场景计数与 FAQ 均在本页服务端计算。首页 section 为客户端组件，遵守数据边界：需要动态数据时使用 `routerSummaries`（精简索引），不直接导入 `data.ts`；精选机型只选有官网实拍图的 2026 机型。结构化数据同时输出 WebPage、ItemList 与 FAQPage。

```mermaid
flowchart TD
  A[请求 /] --> B[app/page.tsx RSC]
  B --> C[读取 230 款索引与图片映射]
  B --> D[渲染 Hero 搜索 / 数据条 / 新收录 / 场景 / 对比预览 / 品牌 / FAQ]
  D --> E[搜索表单 GET /routers?q=...]
  D --> F[快捷词 /routers?wifi=... 或 ?q=2.5G]
  D --> G[对比预览 /compare?ids=...]
  E --> H[列表页按 q / wifi 初始化筛选]
  F --> H
```

## 3. 检索与列表模块

**功能**：关键词搜索（命中名称/型号/中英文品牌，以及两字以上的 WiFi 标准、无线速率、端口与功能标签）、品牌与 WiFi 标准筛选、三种排序（发布日期 / 价格 / 型号）、每页 12/24/48 条分页、快速预览弹窗；`?brand=`、`?wifi=`、`?q=` 可初始化筛选。

**业务流程图**：

```mermaid
flowchart TD
  A[进入 /routers] --> B[加载 routers.index.json 精简索引]
  B --> C[读取本地设置 defaultSort/pageSize]
  C --> D[初始 query: search='', brand=URL 白名单品牌或 null, standard=null]
  D --> E[filterSummaries 过滤]
  E --> F[sortSummaries 排序]
  F --> G[paginate 分页]
  G --> H[渲染 RouterCard 列表]
  H --> I{用户操作}
  I -->|输入/筛选/排序| D
  I -->|快速预览| J[QuickViewModal]
  I -->|加入对比| K[ComparisonContext.addRouter]
  I -->|翻页| G
```

**关键逻辑**（`app/lib/router-query.ts`，纯函数、已单测）：

| 函数                 | 输入                             | 输出                 | 行为                                                                                 |
| -------------------- | -------------------------------- | -------------------- | ------------------------------------------------------------------------------------ |
| `filterSummaries`    | `RouterSummary[]`, `RouterQuery` | 过滤后数组           | 关键词匹配 `name/model/brand_zh/brand`，大小写不敏感；品牌与标准精确匹配；空串不过滤 |
| `sortSummaries`      | 数组, `SortOption`, `SortOrder`  | 新数组（不修改入参） | `date` 按 `release_date` 整数、`price` 按 `parsePrice`、`model` 按 `localeCompare`   |
| `clampPage`          | 页码, 总页数                     | 安全页码             | 非数字/<1 归 1，超过总页数取上限                                                     |
| `paginate`           | 数组, 页码, 每页条数             | 当前页切片           | 内部调用 `clampPage`，避免越界空页                                                   |
| `getPaginationItems` | 页码, 总页数                     | 页码/省略号序列      | ≤7 页全展示；长列表保留首尾与当前页邻域，两侧插入省略号                              |

**翻页条**：桌面端使用「上一页 + 页码组 + 下一页」结构，当前页以品牌色实心按钮标记，只有隔两位以上才显示省略号；移动端隐藏页码组，改为前后翻页按钮与「第 X 页，共 Y 页」摘要。所有按钮点击区域不小于 44×44px；点击翻页后自动回到 `#routers-list-page` 顶部，并跟随 `reduceMotion` 设置选择滚动方式。

> 价格解析优先匹配带货币符号的金额，再按显式区间提取；无货币符号且含型号数字时可回退末尾数字，边界用例见 `tests/lib/parse-price.test.ts`。
>
> 机型图由 `getRouterImage(routerId, brand)` 读取受控映射表：命中官网白底图（Vercel Blob），未命中回退品牌 Logo；`isBrandLogoFallback` 仅在该回退场景返回 true，Logo 按约 30% 尺寸展示，避免撑满图台。列表卡片始终显示产品图台（默认 5:4，紧凑密度 16:9），关闭机型图偏好时显示中性占位图。详见 [机型图文档](./router-images.md)。
>
> 列表容器、筛选区、单卡与计数均带语义化 ID（如 `router-grid`、`search-filters`、`router-card-${id}`），便于调试与端到端定位；动态实例后缀使用数据 id，天然唯一。翻页条使用 `pagination`、`pagination-controls`、`pagination-pages`、`pagination-page-<n>`、`prev-page-btn`、`next-page-btn`、`pagination-info` 等 ID。

## 4. 详情与规格模块

**功能**：展示单款路由器完整参数、结构化数据（JSON-LD Product）、分享、评价、加入对比。

**业务流程图**：

```mermaid
flowchart TD
  A[构建期 /routers/:id] --> B[page.tsx generateStaticParams / generateMetadata]
  B --> C{getRouterById id}
  C -->|未找到| D[dynamicParams=false → 真实 404]
  C -->|找到| E[生成机型 SEO 与 OpenGraph 官方图]
  E --> F[ProductJsonLd（服务端）]
  F --> G[RouterDetailContent]
  G --> H[SpecTable 16 行规格]
  G --> I[分享按钮 / 加入对比（客户端 island）]
  G --> J[Reviews 用户评价]
```

**关键逻辑**：

- `params` 为 `Promise<{ id: string }>`（Next 16 异步路由参数），`generateMetadata` 与页面组件均 `await`。
- 规格表 `app/components/spec-table.tsx` 的 16 行核心字段（品牌、型号、价格、年份、WiFi 标准、无线速率、CPU、芯片组、内存、闪存、网口、天线、协议、尺寸、重量、特性）由 `app/components/spec-rows.tsx` 的 `getSpecRows` 单点定义，桌面表格与移动卡片共用；字段改动只需改一处。
- 产品链接经 `safeExternalUrl` 校验：解析 URL 且协议必须为 `https:`，否则返回 `null`，防止 `javascript:` 等危险协议。
- `DATA_UPDATED_AT` 取数据中最新机型年份，`sitemap.ts` 用它作为 `lastModified`。

## 5. 参数对比模块

**功能**：最多 4 款路由器同屏对比，产品列头展示真实机型图，底部对比栏常驻，快速预览，分享链接落地。

**业务流程图**：

```mermaid
flowchart TD
  A[列表/详情点击加入对比] --> B{addRouter id}
  B -->|已满/重复| C[返回 false → Toast 警告]
  B -->|成功| D[ComparisonContext 更新]
  D --> E[写入 routerspec_comparison_routers]
  D --> F[底部 ComparisonBar 显示]
  F --> G[进入 /compare?ids=...]
  G --> H{URL ?ids=}
  H -->|有| I[mergeSharedIds 正则校验 + 存在性校验]
  I --> J[与已存储集合合并去重，截取上限]
  H -->|无| K[仅用已存储集合]
  J --> L[渲染对比表]
  K --> L
  L --> M[useShare 生成 /compare?ids= 并复制]
```

**关键逻辑**（`app/context/comparison-context.tsx`）：

- `addRouter` 在闭包与 updater 内**二次校验**数量上限与重复，防止快速连点越界。
- 分享参数 `ids` 经 `/^[A-Za-z0-9_-]{1,64}$/` 正则与 `routerSummaries.some(...)` 存在性校验，非法 id 被过滤。
- `buildCompareHref` 统一生成 `/compare?ids=...`；底部「开始对比」与分享链接共用，LocalStorage 不可用时仍可从 URL 恢复。
- 产品列头通过 `getRouterImage` 显示真实机型图，图台最大宽 220px、固定 4:3；未匹配机型回退品牌 Logo（约 30% 尺寸），关闭机型图偏好时显示占位图。
- `useShare` 在浏览器端用 `window.location.origin` 构造 URL，SSR 回退到 `SITE_URL`；复制成功/失败均有 Toast。

## 6. 用户评价模块

**功能**：详情页展示社区点赞数、平均评分与评价列表；用户可点赞/取消点赞，填写昵称、1–5 星评分与最长 1000 字评论，发布后可删除自己的评价。

**业务流程图**：

```mermaid
flowchart TD
  A[打开详情页评价区] --> B[getOrCreateViewerId 读取/生成匿名标识]
  B --> C[GET /api/routers/:id/engagement]
  C --> D[渲染点赞数、平均分与评价列表]
  D --> E[点赞按钮]
  E --> F[乐观更新 + POST /like]
  F -->|失败| G[回滚并提示]
  D --> H[提交评价]
  H --> I[POST /reviews]
  I -->|409| J[提示每浏览器每机型一条]
  I -->|成功| K[展示我的评价]
  K --> L[DELETE /reviews]
```

**关键逻辑**：

- 请求经同源 API 读写 Vercel Blob；`app/lib/engagement/store.ts` 使用 ETag 乐观并发，点赞文档与评价文档分离，避免两类写入互相覆盖。
- 浏览器生成 16–64 位匿名 `viewerId`，服务端用 `sha256("routerspec:engagement:{routerId}:{viewerId}")` 取前 32 位十六进制保存；不保存原始标识。
- 同一浏览器对同一机型只计一次点赞、只保留一条评价；删除后可重新提交。评价最多保留 50 条，超出丢弃最旧记录。
- 评分必须为 1–5 整数；昵称 ≤ 50 字、评论 ≤ 1000 字；服务端清理控制字符与零宽字符、统一换行并压缩连续空行，React 渲染负责 HTML 转义。
- 写入接口按 IP + 机型做进程内滑动窗口限流（点赞 30 次/分、评价 6 次/10 分），仅作为单实例成本保护，不宣称强一致安全边界。
- 读取与写入均 `Cache-Control: no-store`；`useCache: false` 保证跨浏览器尽快看到最新互动。
- 当前 Blob store 为 public，互动数据路径包含由服务端密钥派生的 24 位命名空间，页面不暴露直链；如切换 private store，设 `ROUTER_ENGAGEMENT_ACCESS=private`。
- 主题、语言、设置与对比清单仍在 LocalStorage；评价不再写 LocalStorage，见 [04 API](./04-api.md) 与站点 `/privacy` 页面。

## 7. 设置与偏好模块

**功能**：设置面板 7 项——外观（浅/深）、语言、商品型号主图、默认排序、每页数量（12/24/48）、紧凑密度、减少动画。

**关键逻辑**：

- 外观/语言分别由 `ThemeContext` / `TranslationContext` 管理；其余 5 项由 `SettingsContext` 管理。
- 所有设置经 `useStoredState` 持久化；`compactDensity` 与 `reduceMotion` 写入 `<html data-density>` / `<html data-reduce-motion>`，由全局 CSS 生效。
- 非法数据经 `isValidSettings` 校验失败后回退默认值并输出 `console.warn`；写回失败由 `useStoredState` 派发 `routerspec:storage-error`，`ToastProvider` 统一提示 `error.storage`（见 `tests/hooks/use-stored-state.test.tsx`）。

## 8. 三语与主题模块

**功能**：简体中文 `zh`（默认）、繁体中文 `zh-Hant`（台湾用语）、英文 `en`；缺失词条回退简中；深/浅主题。

**流程**：

```mermaid
flowchart TD
  A[SSR 首帧: locale=zh, theme=dark] --> B[挂载 useEffect]
  B --> C{有存储偏好?}
  C -->|是| D[load 并枚举校验]
  C -->|否| E[navigator.language 归一化]
  D --> F[setLocale / setTheme]
  E --> F
  F --> G[更新 document.documentElement.lang 与 class]
  G --> H[t key 查找 → 缺失回退 zh → 再缺失返回 key]
```

**关键逻辑**：`t(key)` 先查当前语言，未命中查 `FALLBACK_LOCALE`（简中），再未命中返回 key 本身；`interpolate` 以 `\{(\w+)\}` 替换变量。`check:i18n` 门禁校验三语键集合一致、繁中不残留简体字形、所有语言含 `{count}` 占位符；词条数以命令输出为准。

## 9. 共享基础模块

| 模块                             | 职责                                                                   | 备注                                                      |
| -------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------- |
| `lib/storage.ts`                 | `createStorage<T>` 统一读写 + validator + `has()`                      | 通用 LocalStorage 访问；评价已迁到服务端                  |
| `hooks/use-router-engagement.ts` | 匿名标识、加载/重试、乐观点赞、评价发布/删除                           | 详情页社区互动状态                                        |
| `lib/engagement/*`               | 类型、校验、状态归并、哈希、Blob 读写、限流与 API 客户端/错误映射      | 服务端与客户端共享的类型边界                              |
| `hooks/use-stored-state.ts`      | SSR 默认值 → 挂载后恢复 → 后续写回                                     | 避免 hydration 不一致                                     |
| `hooks/use-click-outside.ts`     | 下拉/弹窗点击外部关闭                                                  | —                                                         |
| `lib/site.ts`                    | `absoluteUrl()` / `localizedAlternates()` / `SITE_URL`                 | SEO、hreflang 与分享链接的域名来源                        |
| `lib/version.ts`                 | `VERSION_LABEL = V<version>· build <id>`                               | 页脚展示                                                  |
| `lib/router-images.ts`           | `getRouterImage(id, brand)`：按 id 查官网机型图，未命中回退品牌 Logo   | `routerId` 为实际查表键，无 `model` 参数                  |
| `lib/brand-config.ts`            | 品牌配色与 `getBrandImage()`                                           | 主图路径由 `router-images.ts` 统一出口                    |
| `components/ui/*`                | Badge/Button/Card/Dialog/DropdownMenu/Input                            | Radix + CVA + Tailwind 原子组件                           |
| `styles/utilities.css`           | `--content-max-width` + `.page-container` 统一最大宽度/居中/边距       | 全站页面容器单一来源，替代各处 `container` 与重复 padding |
| `components/page-breadcrumb.tsx` | 共享面包屑（首页 / 列表 / 详情 / 品牌库 / 对比 / 使用说明 / 免责声明） | 统一结构与间距，最后一项自动标记 `aria-current="page"`    |
| `components/json-ld/`            | WebSite/Organization/Product 结构化数据                                | `<` 转义为 `\u003c`                                       |

## 10. 品牌库模块

**入口**：`/brands`，导航「品牌」与首页品牌墙「查看全部品牌」均可进入。

**功能**：展示品牌档案（中文名、英文名、成立年份、总部/起源、定位与代表系列），按「已在库品牌」和「持续收录品牌」分组。已在库品牌卡片显示在库机型数量，并直达 `/routers?brand=<brand>`；暂无在库机型的品牌显示「机型整理中」，只提供官网入口，不进入列表筛选与对比。

**关键逻辑**：

- `app/lib/brand-logos.ts` 维护 `BRAND_LOGO_MAP`，按 `BrandProfile.slug` 映射到 `public/images/brands/<slug>.webp`；`BrandCard` 命中时渲染 Logo，缺失时回退字母缩写。
- `app/lib/brand-profiles.ts` 汇总 `brand-profiles-existing*.ts`（已有在库机型的品牌）与 `brand-profiles-watchlist.ts`（仅品牌档案）；每条档案含三语介绍，页面按当前 `locale` 取用。
- `app/brands/page.tsx` 在服务端用 `routerSummaries` 统计每个品牌的在库机型数量，生成 `BRAND_PROFILES` + `count` 的可序列化数据，并输出 `CollectionPage` + `ItemList` JSON-LD。
- `BrandCard` 以 `count > 0` 决定卡片状态与链接：有在库机型走内部筛选页，无在库机型走官网外链。
- 品牌索引标签与卡片图台均给 Logo 加白色底片，避免深色标识在暗色主题下不可见；品牌数量与机型数量均动态计算，不写死在组件或文档里。

**语义 ID**：`brands-page`、`brands-hero`、`brands-stats`、`brands-index`、`brands-index-link-<slug>`、`brands-index-logo-<slug>`、`brands-in-data`、`brands-watchlist`、`brand-card-<slug>`、`brand-name-<slug>`、`brand-logo-<slug>`、`brands-footer-cta`、`brands-disclaimer`；首页品牌卡改为 `brand-showcase-card-<slug>`，避免重复 ID。Logo 来源与标准化流程见 [`brand-logos.md`](./brand-logos.md)。

## 11. 信息页与页脚模块

**入口**：页脚「浏览 / 资源 / 关于」三组导航；信息页路径由 `lib/info-page-config.ts` 统一登记。

**功能**：`/about` 说明项目定位、维护方式与独立性；`/sources` 说明首选来源、机型图匹配、核对流程、价格口径与纠错机制；`/privacy` 说明无账号、服务端互动数据、LocalStorage、Cookie 与第三方资源；`/terms` 说明 MIT 许可、引用、合理使用与责任限制。四个页面共用 `InfoPage` 布局，均提供目录、章节卡片、相关入口与三语正文。

**关键逻辑**：

- `app/lib/info-page-config.ts` 是路径与章节顺序的单一来源；`info-page-seo.ts` 生成 title、description、keywords、canonical、Open Graph 与 `WebPage`/`AboutPage` + `BreadcrumbList` JSON-LD。
- `components/info-page-content.tsx` 按 `pageKey` 读取 `info.*` 三语词条，并注入动态机型/品牌数量；页脚链接由 `components/footer-links.tsx` 数据驱动，外部链接统一 `noopener noreferrer`。
- 信息页词条拆到 `lib/i18n/{zh,zh-Hant,en}/pages.ts`，`scripts/check-i18n.mjs` 扫描语言目录全部 `.ts` 文件，避免新增文件逃过键集合校验。

**语义 ID**：`about-page`、`sources-page`、`privacy-page`、`terms-page`、`{page}-breadcrumb`、`{page}-hero`、`{page}-toc`、`{page}-section-<key>`、`{page}-related`、`{page}-jsonld`；页脚为 `footer-links-explore|resources|about`、`footer-link-<group>-<key>`、`footer-stats`、`footer-social-github`。

## 12. 变更记录

| 文档版本 | 日期       | 变更摘要                                                                                                          |
| -------- | ---------- | ----------------------------------------------------------------------------------------------------------------- |
| 1.0      | 2026-11-25 | 首次建立：9 个模块的职责、流程图（Mermaid）、关键逻辑与已知边界                                                   |
| 1.1      | 2026-11-29 | 同步 v0.13.28：修正价格解析/规格表/存储提示/模块归属等已落地项，补充统一容器说明                                  |
| 1.2      | 2026-11-30 | 融合未发版批次：容器宽度令牌化、新增共享面包屑、移动端筛选/排序结构调整                                           |
| 1.3      | 2026-12-02 | 同步 v0.13.29：`?brand=` 初始筛选、详情页 SSG、机型图回退与语义化 ID 约定                                         |
| 1.4      | 2026-12-07 | 同步 v0.13.32：修正机型图模块描述、列表卡片图台与规格字段事实                                                     |
| 1.5      | 2026-12-09 | 新增品牌库模块（`/brands`、品牌档案数据、语义 ID 与 JSON-LD），同步 v0.13.37                                      |
| 1.6      | 2026-12-09 | 同步 v0.13.38：品牌档案拆出 2026 分组，机型图映射扩至 104 个 key                                                  |
| 1.7      | 2026-12-09 | 同步 v0.13.39：机型图映射扩至 123 个 key，来源扩至官方商店/授权零售平台                                           |
| 1.8      | 2026-12-09 | 同步 v0.13.40：品牌库接入 23 个全色 Logo、`brand-logos.ts`、暗色适配与语义 ID                                     |
| 1.9      | 2026-12-09 | 同步 v0.13.41：对比页产品列头接入真实机型图，补 `buildCompareHref` 入口与图台边界                                 |
| 2.0      | 2026-12-09 | 同步 v0.13.42：机型图映射扩至 139 个 key，新增 Netgear、Linksys、小米/红米、荣耀与锐捷                            |
| 2.1      | 2026-12-10 | 同步 v0.13.43：数据审计至 187 款，清理 3 个孤儿映射，有效映射 136 个 key（136/187）                               |
| 2.2      | 2026-12-10 | 同步 v0.13.44：RB5009 主图由电源适配器替换为官方整机图（900×900 WebP）                                            |
| 2.3      | 2026-12-10 | 同步 v0.13.45：新增信息页与页脚三组导航，补 `InfoPage`、SEO/JSON-LD 与三语词条拆分                                |
| 2.4      | 2026-12-10 | 同步 v0.13.46：`isBrandLogoFallback` 统一识别缺图回退，Logo 按约 30% 展示而非撑满图台                             |
| 2.5      | 2026-12-10 | 同步 v0.13.47：翻页条重构为页码 + 省略号，补 `getPaginationItems` 纯函数与移动端摘要布局                          |
| 2.6      | 2026-12-10 | 同步 v0.13.48：评价迁移到 Vercel Blob，新增点赞/平均分/删除评价、匿名哈希去重与限流                               |
| 2.7      | 2026-12-11 | 同步 v0.13.51：35 个零机型品牌补代表机型，机型 187→222；新增品牌 Logo 归一化别名并补覆盖测试                      |
| 2.8      | 2026-12-12 | 同步 v0.13.52：新增 8 款 2025–2026 机型；补 6 条数据完整性测试，覆盖数值、标准、年份与链接一致性                  |
| 2.9      | 2026-12-12 | 同步 v0.13.53：首页重构为查询入口，列表支持 `?q=` / `?wifi=` 初始化，搜索扩展至标准、速率、端口与功能标签         |
| 2.10     | 2026-12-12 | 同步 v0.13.54：全站机型参数与三语文案复核；修正 30 余条数据，删除重复 RS700S 旧记录并补 RS600，新增 2 条数据测试  |
| 2.11     | 2026-12-12 | 同步 v0.13.55：新增 `router-name` 中文品牌 + 型号 + 定位层，接入列表/详情/对比/搜索/SEO；避免 Mesh 与游戏定位误标 |
