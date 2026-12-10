# 04 API 接口文档

> 文档版本：`2.3`　|　对应代码版本：`v0.13.47`　|　最后同步：`2026-12-10`
> 规范源：[`openapi.yaml`](./openapi.yaml)（OpenAPI 3.1.0）。本文为人类可读版本。

## 目录

1. [接口总览](#1-接口总览)
2. [重要声明：无写入 API](#2-重要声明无写入-api)
3. [页面接口](#3-页面接口)
4. [数据接口](#4-数据接口)
5. [SEO 与资源接口](#5-seo-与资源接口)
6. [数据契约](#6-数据契约)
7. [错误码与错误处理](#7-错误码与错误处理)
8. [调用示例](#8-调用示例)
9. [变更记录](#9-变更记录)

---

## 1. 接口总览

| 路径                       | 方法 | 分类 | 返回类型                       | 说明                                |
| -------------------------- | ---- | ---- | ------------------------------ | ----------------------------------- |
| `/`                        | GET  | 页面 | `text/html`                    | 首页                                |
| `/routers`                 | GET  | 页面 | `text/html`                    | 路由器列表；支持 `?brand=` 初始筛选 |
| `/routers/{id}`            | GET  | 页面 | `text/html`                    | 详情页；未知 id → 404               |
| `/compare?ids=...`         | GET  | 页面 | `text/html`                    | 对比页；`ids` 为逗号分隔 id         |
| `/usage`                   | GET  | 页面 | `text/html`                    | 使用说明                            |
| `/brands`                  | GET  | 页面 | `text/html`                    | 品牌库；品牌介绍与在库机型入口      |
| `/about`                   | GET  | 页面 | `text/html`                    | 关于项目、维护方式与独立性          |
| `/sources`                 | GET  | 页面 | `text/html`                    | 数据来源、核对流程与纠错机制        |
| `/privacy`                 | GET  | 页面 | `text/html`                    | 隐私政策；本地存储与无追踪说明      |
| `/terms`                   | GET  | 页面 | `text/html`                    | 使用条款；许可、引用与合理使用      |
| `/disclaimer`              | GET  | 页面 | `text/html`                    | 免责声明                            |
| `/data/routers.index.json` | GET  | 数据 | `application/json`             | 客户端精简索引（`RouterSummary[]`） |
| `/robots.txt`              | GET  | SEO  | `text/plain`                   | robots 规则                         |
| `/sitemap.xml`             | GET  | SEO  | `application/xml`              | 站点地图                            |
| `/manifest.json`           | GET  | SEO  | `application/json`             | Web App Manifest                    |
| `/icon.svg`                | GET  | 资源 | `image/svg+xml`                | 站点图标                            |
| `/logo.svg`                | GET  | 资源 | `image/svg+xml`                | README/页头展示用 Logo              |
| `/images/{path}`           | GET  | 资源 | `image/webp` / `image/svg+xml` | 品牌 Logo / 占位图                  |

- 共 13 个只读路径；基础 URL：默认 `https://router.appti.cn`（`NEXT_PUBLIC_SITE_URL`）；本地为 `http://localhost:3000`。
- 请求方法：**全部为 GET**；本站没有 POST/PUT/PATCH/DELETE 接口。

## 2. 重要声明：无写入 API

- `app/` 下**没有 `route.ts` / `route.js` 文件**，不存在服务端业务接口。
- 用户评价、对比集合、主题、语言、设置均写入浏览器 **LocalStorage**，键统一 `routerspec_` 前缀，详见 [03 模块说明](./03-modules.md) 与 `app/lib/storage.ts`。
- `robots.txt` 中 `disallow: /api/` 是历史预留规则，当前无 `/api/` 路径；不属于可用接口。
- 因此 OpenAPI 规范仅描述「可访问的只读资源」，不包含请求体、鉴权方案或写入端点。

## 3. 页面接口

### 3.1 `GET /routers?brand=...`

| 项       | 内容                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------- |
| 查询参数 | `brand`（string，可选）：品牌英文名，如 `TP-Link`；服务端用索引品牌白名单校验，非法值回退为全部         |
| 处理逻辑 | `app/routers/page.tsx`（动态 RSC）读取 `searchParams.brand`，校验后作为 `initialBrand` 下发给客户端列表 |
| 其余条件 | 关键词、WiFi 标准、排序、页码仍保存在客户端状态，不进入 URL                                             |
| 成功响应 | `200` + HTML（SSR 首屏 + 客户端筛选/排序/分页）                                                         |

### 3.2 `GET /routers/{id}`

| 项       | 内容                                                                                                                  |
| -------- | --------------------------------------------------------------------------------------------------------------------- |
| 路径参数 | `id`（string，必填）：来自 `data/routers.json` 的 id；代码按数据存在性判断，`getRouterById` 无正则校验，未命中即 404  |
| 处理逻辑 | `app/routers/[id]/page.tsx` 用 `generateStaticParams` 构建期预渲染全部机型；`dynamicParams = false`，未知 id 直接 404 |
| 成功响应 | `200` 静态 HTML；含机型级 `<title>`/description/keywords、官方机型图 OpenGraph 与 Product JSON-LD                     |
| 失败响应 | `404` + NotFound 组件 HTML                                                                                            |
| 示例 id  | `tp-link-archer-be900`                                                                                                |

### 3.3 `GET /compare?ids=...`

| 项       | 内容                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------- |
| 查询参数 | `ids`（string，可选）：逗号分隔的路由器 id；由 `useShare` 生成                                          |
| 校验     | `ComparisonContext.mergeSharedIds` 用 `/^[A-Za-z0-9_-]{1,64}$/` 正则 + 索引存在性校验；非法 id 静默忽略 |
| 上限     | 与 LocalStorage 集合合并去重后，按 `MAX_COMPARE_COUNT` 截断                                             |
| 成功响应 | `200` + HTML（客户端渲染对比表）                                                                        |

> `/routers` 仅接受 `?brand=` 作为服务端初始筛选；关键词、WiFi 标准、排序、页码保存在客户端状态，详见 [03 §3](./03-modules.md)。

## 4. 数据接口

### 4.1 `GET /data/routers.index.json`

- 供全部客户端组件使用的 15 字段精简索引（`RouterSummary[]`）。
- 生成方式：`npm run build:data`；CI 通过 `git diff --exit-code` 校验一致性。
- 成功响应 `200` + JSON 数组；示例见下文 [调用示例](#8-调用示例)。

### 4.2 全量数据（非 HTTP 接口）

- 30 字段全量数据（`RouterSpec[]`）存放于 `data/routers.json`，由服务端 `app/lib/data.ts` 直接 import。
- 该文件不在 `public/`，**没有对应的 HTTP 端点**；客户端组件禁止 import，以免进入 Bundle。

## 5. SEO 与资源接口

| 路径                          | 说明                                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------------- |
| `/robots.txt`                 | `user-agent: *`、`allow: /`、`disallow: /api/` 与 `/_next/`、`sitemap: <SITE_URL>/sitemap.xml` |
| `/sitemap.xml`                | 静态页 + 全部详情页 URL，`lastModified` 取数据中最新机型年份                                   |
| `/manifest.json`              | PWA manifest（名称、图标、主题色等）                                                           |
| `/icon.svg` / `/logo.svg`     | 站点图标（SVG）                                                                                |
| `/images/routers/<brand>.svg` | 品牌主图（离线 SVG），`getRouterImage` 按品牌选择                                              |

### 5.1 安全响应头（`next.config.ts` 单点维护）

所有路径均返回：

| 响应头                                                            | 值 / 策略                                                                                 |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `X-Content-Type-Options`                                          | `nosniff`                                                                                 |
| `X-Frame-Options`                                                 | `DENY`                                                                                    |
| `Referrer-Policy`                                                 | `strict-origin-when-cross-origin`                                                         |
| `Permissions-Policy`                                              | 禁用 `camera` / `microphone` / `geolocation` / `payment`                                  |
| `Strict-Transport-Security`                                       | `max-age=31536000; includeSubDomains`                                                     |
| `Content-Security-Policy` / `Content-Security-Policy-Report-Only` | 生产强制 CSP；开发仅报告。含 `default-src 'self'`、`script-src 'self' 'unsafe-inline'` 等 |

> CSP 口径：`NODE_ENV=production` 时下发强制执行头；开发环境保留 Report-Only 以便 Next dev 热更新。主题引导脚本与 JSON-LD 均为内联脚本，因此保留 `'unsafe-inline'`；平台级代理不得覆盖上述响应头。

## 6. 数据契约

### 6.1 `RouterSummary`（精简索引，15 字段）

`id, brand, brand_zh, model, name, price_range, release_date, wifi_standard, wireless_speed, cpu, ram, flash, ports, features, status`

类型定义：`app/lib/types/router-summary.ts`。枚举：`wifi_standard ∈ {WiFi 7, WiFi 6E, WiFi 6, WiFi 5, 无}`；`status ∈ {active, discontinued}`。

### 6.2 `RouterSpec`（全量数据，30 字段）

包含 `RouterSummary` 全部字段，另含：`release_year, chipset, antennas, protocols, dimensions, weight, image, description, product_url` 及可选增强字段 `ram_mb, wireless_speed_mbps, port_specs, antennas_count, dimensions_mm, weight_g`。

类型定义：`app/lib/types/router.ts`。`product_url` 在详情页仅允许 `https:` 协议（`safeExternalUrl` 校验）。

> JSON Schema 见 [`openapi.yaml` → `components.schemas`](./openapi.yaml)；字段数量以运行时数据为准。

## 7. 错误码与错误处理

| 场景                  | HTTP 状态    | 表现                                                        | 处理建议                                                      |
| --------------------- | ------------ | ----------------------------------------------------------- | ------------------------------------------------------------- |
| 未知路由              | `404`        | Next.js 默认 404 页面                                       | 检查路径拼写                                                  |
| 未知路由器 id         | `404`        | 本站 `not-found.tsx` 渲染的中文 404 页面                    | 从 `/routers` 选取有效 id                                     |
| 静态资源不存在        | `404`        | 默认 404                                                    | 检查 `public/` 路径                                           |
| 构建期数据不一致      | —            | CI `git diff --exit-code` 失败                              | 重跑 `npm run build:data` 并提交索引                          |
| i18n 词条缺失         | —            | `npm run check:i18n` 失败                                   | 同步三语词条                                                  |
| LocalStorage 写入失败 | 无 HTTP 状态 | 全站统一 `routerspec:storage-error` → Toast `error.storage` | 检查隐私模式/配额；见 `tests/hooks/use-stored-state.test.tsx` |
| 分享链接复制失败      | 无 HTTP 状态 | Toast `share.failed`                                        | 检查剪贴板权限/HTTPS 环境                                     |

> 本站无自定义 JSON 错误体；所有错误通过 HTTP 状态码 + 页面渲染或 Toast 表达。

## 8. 调用示例

```bash
# 1) 获取首页 HTML
curl -sS -o /dev/null -w '%{http_code}\n' https://router.appti.cn/

# 2) 获取精简索引（客户端数据）
curl -sS https://router.appti.cn/data/routers.index.json \
  | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const a=JSON.parse(s);console.log('count:',a.length,'first:',a[0].id)})"

# 3) 全量数据仅存在于仓库内，从源码读取
node -e "const d=require('./data/routers.json');console.log('count:',d.length,'first:',d[0].id)"

# 4) 打开详情页（未知 id 观察 404）
curl -sS -o /dev/null -w '%{http_code}\n' https://router.appti.cn/routers/tp-link-archer-be900
curl -sS -o /dev/null -w '%{http_code}\n' https://router.appti.cn/routers/does-not-exist

# 5) 分享链接（浏览器打开）
# https://router.appti.cn/compare?ids=tp-link-archer-be900,asus-rt-ax89x
```

## 9. 变更记录

| 文档版本 | 日期       | 变更摘要                                                                                                    |
| -------- | ---------- | ----------------------------------------------------------------------------------------------------------- |
| 1.0      | 2026-11-25 | 首次建立：13 个 HTTP 接口清单、数据契约、错误码与调用示例；配套 OpenAPI 3.1 规范                            |
| 1.1      | 2026-11-29 | 同步 v0.13.28：补齐 `/logo.svg`、安全响应头小节，修正 id 校验与存储失败提示表述，改跨平台的全量数据读取示例 |
| 1.2      | 2026-12-02 | 同步 v0.13.29：新增 `/routers?brand=`；详情页改 SSG 与 `dynamicParams=false`；补官方机型图元数据            |
| 1.3      | 2026-12-07 | 同步 v0.13.32：接口契约未变，仅校准 OpenAPI 版本号与文档版本口径                                            |
| 1.4      | 2026-12-09 | 同步 v0.13.37：`/brands` 页面与 `CollectionPage`/`ItemList` JSON-LD 纳入只读资源清单                        |
| 1.5      | 2026-12-09 | 同步 v0.13.38：数据条目与索引数量更新，接口契约未变                                                         |
| 1.6      | 2026-12-09 | 同步 v0.13.39：图片映射覆盖更新，接口契约未变                                                               |
| 1.7      | 2026-12-09 | 同步 v0.13.40：品牌 Logo 为静态资源，页面路由与接口契约未变                                                 |
| 1.8      | 2026-12-09 | 同步 v0.13.41：对比入口改为 `/compare?ids=...`，`ids` 解析与校验契约未变                                    |
| 1.9      | 2026-12-09 | 同步 v0.13.43：仅新增静态机型图映射，无 API 路由或响应契约变更                                              |
| 2.0      | 2026-12-10 | 同步 v0.13.44：RB5009 商品主图修复，不涉及 API 路由或响应契约                                               |
| 2.1      | 2026-12-10 | 同步 v0.13.45：新增 `/about`、`/sources`、`/privacy`、`/terms` 只读页面路由与 sitemap 条目                  |
| 2.2      | 2026-12-10 | 同步 v0.13.46：仅调整缺图机型的品牌 Logo 展示尺寸，不涉及 API 路由或响应契约                                |
| 2.3      | 2026-12-10 | 同步 v0.13.47：仅调整列表翻页 UI 与客户端页码状态，不涉及 API 路由或响应契约                                |
