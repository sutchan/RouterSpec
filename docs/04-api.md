# 04 API 接口文档

> 文档版本：`3.0`　|　对应代码版本：`v0.13.48`　|　最后同步：`2026-12-10`
> 规范源：[`openapi.yaml`](./openapi.yaml)（OpenAPI 3.1.0）。本文为人类可读版本。

## 目录

1. [接口总览](#1-接口总览)
2. [互动写入 API](#2-互动写入-api)
3. [页面接口](#3-页面接口)
4. [数据接口](#4-数据接口)
5. [SEO 与资源接口](#5-seo-与资源接口)
6. [数据契约](#6-数据契约)
7. [错误码与错误处理](#7-错误码与错误处理)
8. [调用示例](#8-调用示例)
9. [变更记录](#9-变更记录)

---

## 1. 接口总览

| 路径                           | 方法        | 分类 | 返回类型                       | 说明                                   |
| ------------------------------ | ----------- | ---- | ------------------------------ | -------------------------------------- |
| `/`                            | GET         | 页面 | `text/html`                    | 首页                                   |
| `/routers`                     | GET         | 页面 | `text/html`                    | 路由器列表；支持 `?brand=` 初始筛选    |
| `/routers/{id}`                | GET         | 页面 | `text/html`                    | 详情页；未知 id → 404                  |
| `/compare?ids=...`             | GET         | 页面 | `text/html`                    | 对比页；`ids` 为逗号分隔 id            |
| `/usage`                       | GET         | 页面 | `text/html`                    | 使用说明                               |
| `/brands`                      | GET         | 页面 | `text/html`                    | 品牌库；品牌介绍与在库机型入口         |
| `/about`                       | GET         | 页面 | `text/html`                    | 关于项目、维护方式与独立性             |
| `/sources`                     | GET         | 页面 | `text/html`                    | 数据来源、核对流程与纠错机制           |
| `/privacy`                     | GET         | 页面 | `text/html`                    | 隐私政策；服务端互动数据与本地偏好说明 |
| `/terms`                       | GET         | 页面 | `text/html`                    | 使用条款；许可、引用与合理使用         |
| `/disclaimer`                  | GET         | 页面 | `text/html`                    | 免责声明                               |
| `/data/routers.index.json`     | GET         | 数据 | `application/json`             | 客户端精简索引（`RouterSummary[]`）    |
| `/api/routers/{id}/engagement` | GET         | API  | `application/json`             | 点赞数、平均分与评价列表               |
| `/api/routers/{id}/like`       | POST        | API  | `application/json`             | 点赞 / 取消点赞                        |
| `/api/routers/{id}/reviews`    | POST/DELETE | API  | `application/json`             | 发布 / 删除本人评价                    |
| `/robots.txt`                  | GET         | SEO  | `text/plain`                   | robots 规则                            |
| `/sitemap.xml`                 | GET         | SEO  | `application/xml`              | 站点地图                               |
| `/manifest.json`               | GET         | SEO  | `application/json`             | Web App Manifest                       |
| `/icon.svg`                    | GET         | 资源 | `image/svg+xml`                | 站点图标                               |
| `/logo.svg`                    | GET         | 资源 | `image/svg+xml`                | README/页头展示用 Logo                 |
| `/images/{path}`               | GET         | 资源 | `image/webp` / `image/svg+xml` | 品牌 Logo / 占位图                     |

- 共 13 个只读页面/数据/SEO/资源路径 + 3 个互动 API 路径；基础 URL：默认 `https://router.appti.cn`（`NEXT_PUBLIC_SITE_URL`）；本地为 `http://localhost:3000`。
- 页面、数据与资源仍为只读 GET；互动 API 无账号鉴权，使用匿名浏览器标识去重，并配合限流与输入校验。

## 2. 互动写入 API

- 代码位于 `app/api/routers/[id]/engagement|like|reviews/route.ts`，`runtime = 'nodejs'`、`dynamic = 'force-dynamic'`，全部返回 `Cache-Control: no-store`。
- 数据保存在 **Vercel Blob**：`router-engagement/v1/{namespace}/{routerId}/likes.json` 与 `reviews.json`。`namespace` 由 `ROUTER_ENGAGEMENT_SECRET`（缺省回退 `BLOB_READ_WRITE_TOKEN`）派生，避免公开 store 路径被枚举。
- 当前生产 Blob store 为 public；如需私有访问，设 `ROUTER_ENGAGEMENT_ACCESS=private`，代码会切换到带鉴权的 `get`。
- 评价与点赞共享匿名 `viewerId`（16–64 位，`[A-Za-z0-9_-]`）；服务端只保存 `sha256("routerspec:engagement:{routerId}:{viewerId}")` 前 32 位十六进制，不保存原值。
- 每个浏览器、每个机型：点赞只计一次，评价只保留一条；删除后可重新提交。每个机型最多保留 50 条评价。
- 写入使用 ETag 乐观并发（`ifMatch`），冲突最多重试 4 次；首次创建禁止覆盖。
- 限流按 IP + 机型：读取 120 次/分、点赞 30 次/分、评价写入 6 次/10 分、删除 10 次/10 分。限流为单实例进程内保护，不构成强一致安全边界。
- 请求体上限约 4 KB；仅接受 `application/json`。

### 2.1 `GET /api/routers/{id}/engagement`

| 项       | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 路径参数 | `id`：已登记机型 id；未知返回 `404 not_found`                    |
| 查询参数 | `viewerId`（可选）：合法时返回 `viewerLiked` 与 `viewerReviewId` |
| 成功响应 | `200` + `EngagementSnapshot`                                     |
| 失败响应 | `404 not_found` / `429 rate_limited` / `503 storage_unavailable` |

### 2.2 `POST /api/routers/{id}/like`

请求体：`{ "viewerId": "...", "action": "like" | "unlike" }`。

成功响应 `200` + `{ likes, viewerLiked, updatedAt }`；重复点赞幂等，取消未点赞也幂等。

### 2.3 `POST /api/routers/{id}/reviews`

请求体：

```json
{
  "viewerId": "visitor-1234567890",
  "userName": "小林",
  "rating": 4,
  "comment": "信号稳定，覆盖不错。"
}
```

- 成功 `200` + `ReviewListResponse`。
- 重复提交 `409 already_reviewed`。
- 非法字段 `400 invalid_request`；超过 4 KB `413 payload_too_large`。

### 2.4 `DELETE /api/routers/{id}/reviews`

请求体：`{ "viewerId": "..." }`。删除本人评价；无评价时幂等返回当前列表。

成功 `200` + `ReviewListResponse`（`viewerReviewId` 变为 `null`）。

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

### 6.3 社区互动契约

`EngagementSnapshot`：

| 字段             | 类型           | 说明                                  |
| ---------------- | -------------- | ------------------------------------- |
| `routerId`       | string         | 机型 id                               |
| `likes`          | number         | 去重后的点赞总数                      |
| `viewerLiked`    | boolean        | 当前 `viewerId` 是否已点赞            |
| `viewerReviewId` | string \| null | 当前 `viewerId` 的评价 id             |
| `reviews`        | `Review[]`     | 最多 50 条，按 `createdAt` 倒序       |
| `reviewCount`    | number         | 评价条数                              |
| `averageRating`  | number \| null | 平均分，保留一位小数；无评价为 `null` |
| `updatedAt`      | string         | 点赞与评价文档中较新的 ISO 时间戳     |

`Review`：`id`（UUID）、`routerId`、`rating`（1–5 整数）、`comment`（≤1000）、`userName`（≤50）、`date`（`YYYY-MM-DD`）、`createdAt`（ISO）。

API 错误体固定为：

```json
{ "error": { "code": "already_reviewed", "message": "This viewer already reviewed the router" } }
```

## 7. 错误码与错误处理

| 场景                    | HTTP 状态    | 表现 / `code`                                               | 处理建议                                                      |
| ----------------------- | ------------ | ----------------------------------------------------------- | ------------------------------------------------------------- |
| 未知路由                | `404`        | Next.js 默认 404 页面                                       | 检查路径拼写                                                  |
| 未知路由器 id（页面）   | `404`        | 本站 `not-found.tsx` 渲染的中文 404 页面                    | 从 `/routers` 选取有效 id                                     |
| 互动 API：未知机型      | `404`        | JSON `not_found`                                            | 使用已登记机型 id                                             |
| 互动 API：字段/动作非法 | `400`        | JSON `invalid_request`                                      | 检查 `viewerId`、`rating`、`action`、`Content-Type`           |
| 互动 API：请求体过大    | `413`        | JSON `payload_too_large`                                    | 评论控制在 1000 字内                                          |
| 互动 API：重复评价      | `409`        | JSON `already_reviewed`                                     | 先删除本人评价再提交                                          |
| 互动 API：触发限流      | `429`        | JSON `rate_limited` + `Retry-After`                         | 按等待秒数重试                                                |
| 互动 API：Blob 不可用   | `503`        | JSON `storage_unavailable`                                  | 检查 `BLOB_READ_WRITE_TOKEN` / store 访问级别                 |
| 互动 API：未预期错误    | `500`        | JSON `internal_error`                                       | 查看服务端日志                                                |
| 静态资源不存在          | `404`        | 默认 404                                                    | 检查 `public/` 路径                                           |
| 构建期数据不一致        | —            | CI `git diff --exit-code` 失败                              | 重跑 `npm run build:data` 并提交索引                          |
| i18n 词条缺失           | —            | `npm run check:i18n` 失败                                   | 同步三语词条                                                  |
| LocalStorage 写入失败   | 无 HTTP 状态 | 全站统一 `routerspec:storage-error` → Toast `error.storage` | 检查隐私模式/配额；见 `tests/hooks/use-stored-state.test.tsx` |
| 分享链接复制失败        | 无 HTTP 状态 | Toast `share.failed`                                        | 检查剪贴板权限/HTTPS 环境                                     |

> 页面与静态资源仍以 HTTP 状态码 + 页面渲染/Toast 表达错误；只有 `/api/routers/*` 返回 JSON 错误体。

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

# 6) 读取互动快照（viewerId 可选）
curl -sS "https://router.appti.cn/api/routers/tp-link-archer-be900/engagement?viewerId=visitor-1234567890"

# 7) 点赞 / 取消点赞
curl -sS -X POST https://router.appti.cn/api/routers/tp-link-archer-be900/like \
  -H 'Content-Type: application/json' \
  -d '{"viewerId":"visitor-1234567890","action":"like"}'

# 8) 发布评价（同一浏览器同一机型仅一条）
curl -sS -X POST https://router.appti.cn/api/routers/tp-link-archer-be900/reviews \
  -H 'Content-Type: application/json' \
  -d '{"viewerId":"visitor-1234567890","userName":"小林","rating":4,"comment":"信号稳定。"}'

# 9) 删除本人评价
curl -sS -X DELETE https://router.appti.cn/api/routers/tp-link-archer-be900/reviews \
  -H 'Content-Type: application/json' \
  -d '{"viewerId":"visitor-1234567890"}'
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
| 3.0      | 2026-12-10 | 同步 v0.13.48：新增 3 个互动 API 路径、Vercel Blob 存储、匿名哈希去重、限流与 JSON 错误体                   |
