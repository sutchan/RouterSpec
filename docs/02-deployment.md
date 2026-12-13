# 02 安装部署指南

> 文档版本：`1.4`　|　对应代码版本：`v0.13.48`　|　最后同步：`2026-12-10`
> 适用范围：本地开发、预发（staging）与生产（production）。所有命令在项目根目录执行。

## 目录

1. [环境依赖清单](#1-环境依赖清单)
2. [快速开始（本地开发）](#2-快速开始本地开发)
3. [配置说明](#3-配置说明)
4. [多环境部署方案](#4-多环境部署方案)
5. [部署验证方法](#5-部署验证方法)
6. [回滚与升级](#6-回滚与升级)
7. [变更记录](#7-变更记录)

---

## 1. 环境依赖清单

| 依赖           | 版本 / 要求  | 出处                            | 备注                                                                                                                           |
| -------------- | ------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Node.js        | `24.x`       | `package.json` → `engines.node` | Vercel 项目设置、CI `node-version` 与 `Dockerfile`（`node:24-alpine`）统一为 24.x；本机 `.nvmdrc` 固定 `24.24.0`（实测同版本） |
| npm            | 随 Node 附带 | —                               | 使用 `npm ci` 按锁文件安装，保证与 CI 一致                                                                                     |
| Git            | 任意现代版本 | —                               | 用于检出与版本回退                                                                                                             |
| 磁盘           | 建议 ≥2 GB   | —                               | `node_modules` + `.next` 构建产物                                                                                              |
| Docker（可选） | 任意现代版本 | —                               | 仓库已提供多阶段 `Dockerfile`（见 [07](./07-improvements.md) `OPT-08`）                                                        |

**不需要**独立数据库、Redis 或自建对象存储。机型图与社区互动数据使用 Vercel Blob；互动 API 需要 `BLOB_READ_WRITE_TOKEN`。

## 2. 快速开始（本地开发）

```bash
# 1) 检出代码
git clone <repository-url> RouterSpec && cd RouterSpec

# 2) 按锁文件安装依赖（CI 同款）
npm ci

# 3) 本地开发服务器（默认 http://localhost:3000）
npm run dev

# 4) 另开终端执行门禁校验
npm run lint
npm run lint:css
npm run typecheck
npm test
npm run check:i18n
```

> `npm ci` 触发 `prepare` 脚本初始化 husky 钩子；提交前会自动运行 `lint-staged`。

## 3. 配置说明

### 3.1 环境变量

| 变量                       | 类型   | 默认值                              | 作用                                                              | 设置时机                                     |
| -------------------------- | ------ | ----------------------------------- | ----------------------------------------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | 字符串 | `https://router.appti.cn`           | 站点域名单一来源；用于 metadata、canonical、JSON-LD、分享链接兜底 | **构建期**（`next.config.ts` 的 `env` 注入） |
| `NEXT_PUBLIC_BUILD_ID`     | 字符串 | 构建时刻 `yymmddhhmm`（本地时区）   | 页脚构建编号；CI 可显式覆盖                                       | **构建期**                                   |
| `NEXT_PUBLIC_APP_VERSION`  | 字符串 | 由 `package.json` 的 `version` 注入 | 页脚版本号                                                        | 构建期自动                                   |
| `BLOB_READ_WRITE_TOKEN`    | 密钥   | 无                                  | 读写 Vercel Blob 中的机型图与点赞/评价 JSON                       | 运行时（Vercel 自动注入）                    |
| `ROUTER_ENGAGEMENT_ACCESS` | 枚举   | `public`                            | Blob 访问级别；当前生产 store 为 public；私有 store 设 `private`  | 运行时                                       |
| `ROUTER_ENGAGEMENT_SECRET` | 密钥   | 回退到 `BLOB_READ_WRITE_TOKEN`      | 派生互动数据路径中的不可枚举命名空间，避免公开路径被扫描          | 运行时；轮换会改变路径                       |
| `ROUTER_ENGAGEMENT_PREFIX` | 字符串 | `router-engagement/v1`              | 互动数据前缀；本地/测试用隔离前缀，避免污染生产                   | 运行时                                       |
| `NODE_ENV`                 | 枚举   | 由脚本设置                          | `development` / `production`                                      | 运行时                                       |

> `NEXT_PUBLIC_*` 会在构建期内联到客户端 Bundle，修改后必须重新构建；运行时修改无效。`BLOB_READ_WRITE_TOKEN` 等密钥只在服务端读取，禁止写成 `NEXT_PUBLIC_*`。
>
> 当前 Vercel Blob store 为 **public**，互动 JSON 不会被页面直接链接；路径中包含由 `ROUTER_ENGAGEMENT_SECRET`（缺省回退读写令牌）派生的 24 位哈希命名空间，无法通过机型 id 枚举。若后续切换到 private store，将 `ROUTER_ENGAGEMENT_ACCESS=private` 即可，代码会改用带鉴权的 `get`。

示例（生产构建）：

```bash
NEXT_PUBLIC_SITE_URL=https://router.example.com \
NEXT_PUBLIC_BUILD_ID=2511251000 \
npm run build
```

### 3.2 数据准备

```bash
# 由 data/routers.json 生成 public/data/routers.index.json
npm run build:data
```

- 生成脚本：`scripts/build-router-index.mjs`；输出 15 字段的 `RouterSummary[]`。
- CI 校验：`git diff --exit-code -- public/data/routers.index.json`，确保提交前已重新生成。
- 修改 `routers.json` 后**必须**重跑 `npm run build:data`，否则客户端索引与详情页数据不一致。

### 3.3 Next 配置要点（`next.config.ts`）

- `reactStrictMode: true`、`output: 'standalone'`、`distDir: process.env.NEXT_DIST_DIR ?? '.next'`（本机可用 `NEXT_DIST_DIR` 指向全新目录，规避 IDE 文件锁）。
- `typescript.ignoreBuildErrors: false`（构建时强制类型检查）。
- `env` 注入 `NEXT_PUBLIC_APP_VERSION`（读 `package.json`）、`NEXT_PUBLIC_BUILD_ID`（默认当前 `yymmddhhmm`）与 `NEXT_PUBLIC_SITE_URL`。
- `headers()` 集中配置安全响应头（详见 [04 API](./04-api.md) §5.1）。
- Next.js 16 已移除配置中的 `eslint` 项，Lint 由 CI 的 `npm run lint` 独立执行。

### 3.4 Vercel Blob 互动存储

- 机型图使用 public Blob 前缀 `routers/`；社区互动数据使用独立前缀 `router-engagement/v1/{namespace}/{routerId}/likes.json|reviews.json`。
- `likes.json` 保存匿名哈希到点赞时间的映射；`reviews.json` 保存评价列表和匿名哈希到评价 id 的映射，从而在不登录的前提下限制“每个浏览器、每个机型一条评价”。
- 写入使用 ETag 乐观并发（`ifMatch`）最多重试 4 次；首次创建禁止覆盖，已有文档允许覆盖但要求 ETag 匹配。
- 读取使用 `useCache: false`，避免 CDN 缓存导致点赞/评价延迟。
- 生产必须配置 `BLOB_READ_WRITE_TOKEN`；缺失时互动 API 返回 `503 storage_unavailable`，其余页面仍可正常访问。
- 本地联调建议使用隔离前缀：`ROUTER_ENGAGEMENT_PREFIX=router-engagement/test-<日期>`，测试后删除对应 Blob。

## 4. 多环境部署方案

| 环境            | 用途       | `NEXT_PUBLIC_SITE_URL`                      | 构建命令                                              | 验证重点                           |
| --------------- | ---------- | ------------------------------------------- | ----------------------------------------------------- | ---------------------------------- |
| 本地开发        | 功能开发   | `http://localhost:3000`（可省略，用默认值） | `npm run dev`                                         | HMR、Mock 数据、Lint               |
| 预发 staging    | 上线前验收 | `https://staging.router.example.com`        | `NEXT_PUBLIC_SITE_URL=... npm run build && npm start` | 全套门禁 + 真实域名链接 + 404 页面 |
| 生产 production | 对外服务   | 正式域名                                    | 同预发，CI 注入 `NEXT_PUBLIC_BUILD_ID`                | 监控、缓存头、SEO、性能            |

### 4.1 Standalone 部署（当前推荐）

`output: 'standalone'` 生成自包含运行目录：

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://router.example.com npm run build

# standalone 产物不含 public/ 与 .next/static，需手动复制
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/

# 启动（默认 3000 端口）
PORT=3000 HOSTNAME=0.0.0.0 node .next/standalone/server.js
```

> 如使用反向代理（Nginx/Caddy），将 `/_next/static` 与 `/images`、`/data` 指向静态文件目录，其余请求代理到 Node 进程。

### 4.2 容器部署（当前可用）

仓库已提供多阶段 `Dockerfile`，Node 基线固定为 `24.x`（`node:24-alpine`），构建阶段复制 `public/` 与 `.next/static`，通过 `--build-arg NEXT_PUBLIC_SITE_URL=...` 注入域名：

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://router.example.com -t routerspec:0.13.32 .
docker run --rm -p 3000:3000 -e NODE_ENV=production routerspec:0.13.32
```

生产环境注入值与回滚步骤见 [DEPLOYMENT_RUNBOOK.md](./DEPLOYMENT_RUNBOOK.md)。

### 4.3 CI 流水线（GitHub Actions）

`.github/workflows/ci.yml` 在 `push`/`pull_request` 到 `main`/`develop` 时依次执行：

1. `npm ci`（Node `24.x`，缓存 npm）
2. `npm audit --audit-level=high`
3. `npm run build:data` + `git diff --exit-code -- public/data/routers.index.json`
4. `npm run check:i18n`
5. `npm run lint:docs` / `npm run format:check`
6. `npm run lint` / `npm run lint:css` / `npm run typecheck`
7. `npm run test:coverage`（85% 门禁）
8. `npm run build`

> 首次推送后需在 Actions 页面确认全绿；本机无法模拟 Actions 环境（见 [`tasks.md`](./tasks.md) `VERIFY-01`）。

## 5. 部署验证方法

### 5.1 自动化门禁（本地或 CI）

```bash
npm run lint:docs && npm run format:check \
  && npm run lint && npm run lint:css && npm run typecheck \
  && npm test && npm run test:coverage \
  && npm run check:i18n && npm run build:data && npm run build
```

### 5.2 人工冒烟检查（部署后）

| 检查项     | 方法                                                              | 预期                               |
| ---------- | ----------------------------------------------------------------- | ---------------------------------- |
| 首页可访问 | `curl -I https://<domain>/`                                       | `200`，`content-type: text/html`   |
| 列表页     | 浏览器打开 `/routers`                                             | 卡片渲染，筛选/排序/分页可用       |
| 详情页     | 打开任一 `/routers/<id>`                                          | 参数表 16 行；未知 id 返回真实 404 |
| 对比页     | 选 4 款后跳转 `/compare?ids=...`                                  | 参数被解析，表格显示；超额不加入   |
| 静态数据   | `curl -s https://<domain>/data/routers.index.json \| head -c 200` | 合法 JSON 数组                     |
| SEO        | `curl -s https://<domain>/sitemap.xml` / `/robots.txt`            | 包含正确域名                       |
| 三语       | 切换语言后刷新                                                    | 偏好保持，`<html lang>` 正确       |
| 主题       | 切换深/浅后刷新                                                   | 无闪烁（引导脚本生效）             |

## 6. 回滚与升级

- **回滚代码**：切换到上一个通过 CI 的提交（如 `git checkout <sha>`），重新执行 `npm ci && npm run build` 并部署。历史提交见 `git log`。
- **回滚数据**：`data/routers.json` 与 `public/data/routers.index.json` 成对回退；回退 `routers.json` 后必须重跑 `npm run build:data`。
- **版本升级**：用 `node scripts/update-version.js <new-version>`（不带 `v` 前缀）同步 app 头注释、`package.json`、README 徽章、`docs/project.md` 与 `prototype/` 版本戳；docs-only 升级只同步展示位，源码头注释按「仅改动文件更新」处理；`package-lock.json` 根条目须同步，依赖条目保持 npm 元数据；随后在 `CHANGELOG.md` 顶部新增版本小节（脚本不会自动新增）。
- **注意**：`CHANGELOG.md` 与 `docs/code-review-*.md` 为冻结历史快照，禁止改写旧记录。

## 7. 变更记录

| 文档版本 | 日期       | 变更摘要                                                                                      |
| -------- | ---------- | --------------------------------------------------------------------------------------------- |
| 1.0      | 2026-11-25 | 首次建立：环境依赖、配置/环境变量、本地/预发/生产/CI 部署、验证清单、回滚与升级流程           |
| 1.1      | 2026-11-29 | 同步 v0.13.28：更正 Node 实测口径，补充 `distDir`/env/安全头配置与版本升级脚本的真实覆盖范围  |
| 1.2      | 2026-12-02 | 同步 v0.13.29：生产域名改为 `router.appti.cn`；Docker 示例版本更新；补充 Blob 域名与 SSG 复验 |
| 1.3      | 2026-12-07 | 同步 v0.13.32：Docker 示例版本与 Node 版本出处校准                                            |
| 1.4      | 2026-12-10 | 同步 v0.13.48：新增 Vercel Blob 互动存储、读写令牌与访问级别配置，修正“无需对象存储”旧口径    |
