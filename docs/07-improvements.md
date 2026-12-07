# 07 优化建议与未来展望

> 文档版本：`1.3`　|　对应代码版本：`v0.13.32`　|　评估日期：`2026-11-25`　|　最后同步：`2026-12-07`
> 评估范围：代码实现、架构设计、性能表现、用户体验、工程门禁。基线来自 [`code-review-2026-11-13.md`](./code-review-2026-11-13.md) 与本次实测复核。
> 标准化格式：每条建议含 **问题背景 → 实施方案（技术选型 + 步骤）→ 预期效果（可量化优先）→ 优先级 → 对应任务 ID**。
>
> **状态声明**：本文为 2026-11-25 的评估方案原文，保留历史背景不逐条改写；各条目的实时状态以 [`tasks-done.md`](./tasks-done.md)（全部 OPT-* 已归档）与 [`tasks.md`](./tasks.md)（仅剩外部受阻项）为唯一来源，不要从本文背景段落推断当前状态。

## 目录

1. [评估结论摘要](#1-评估结论摘要)
2. [评估维度与评分](#2-评估维度与评分)
3. [P1 优化建议](#3-p1-优化建议)
4. [P2 优化建议](#4-p2-优化建议)
5. [P3 优化建议与未来展望](#5-p3-优化建议与未来展望)
6. [已采纳的既有改进](#6-已采纳的既有改进)
7. [变更记录](#7-变更记录)

---

## 1. 评估结论摘要

项目整体工程基线良好：CI 门禁覆盖依赖审计、数据一致性、i18n、Lint、样式、类型、测试与生产构建；服务端/客户端数据分离有效降低 Bundle；hydration 处理规范；输入、外链与 JSON-LD 均有安全校验。

本次复核确认主要不足集中在：

1. **错误处理**：缺少框架级 `error.tsx` / `global-error.tsx`（实测均不存在）。
2. **运行时一致性**：`engines >=24.15.0`、`.nvmdrc 26.13.1`、CI `24` 三处不一致。
3. **数据安全暴露**：全量 `routers.json` 位于 `public/`，对外可直接访问。
4. **SEO 完整性**：`metadata.alternates` 仅有 canonical，无 `hreflang` 多语言标注。
5. **测试覆盖口径**：Vitest 仅统计 6 个纯逻辑文件，组件与 Context 无自动化测试。
6. **安全响应头**：`next.config.ts` 无 `headers()`，未配置 CSP 等纵深防御。
7. **文档一致性**：README 的「50+ 项参数」与详情页 16 行规格不符；历史任务文件状态过期。

## 2. 评估维度与评分

| 维度       | 评价                 | 主要依据                                                                          |
| ---------- | -------------------- | --------------------------------------------------------------------------------- |
| 代码规范性 | 良好                 | ESLint/Stylelint/Prettier 全绿；语义化 id、中文注释、40+ 规范条目（`project.md`） |
| 可维护性   | 良好，局部待改进     | 数据/状态/UI 分层清晰；存在规格表双份行定义、常量与 `package.json` 版本重复       |
| 性能表现   | 良好                 | 精简索引约全量的 1/3；`next/image` + `sizes`；RSC 渲染详情页；无组件级 memo       |
| 错误处理   | 待改进               | `ErrorBoundary` 仅覆盖子树；无框架级错误文件；多数存储错误仅 console              |
| 安全性     | 良好，纵深防御不足   | https 外链白名单、JSON-LD `<` 转义、存储校验器齐备；无 CSP；全量数据公开          |
| 依赖管理   | 良好，版本策略待统一 | 锁文件 + `npm ci`；0 high 漏洞；8 moderate 为构建期传递依赖；Node 版本三处不一致  |
| 文档完整性 | 本次完善中           | 原有规范齐全但缺系统化用户/API/部署文档；本目录 01~07 补齐                        |

## 3. P1 优化建议

### OPT-01　补齐框架级错误边界

- **问题背景**：实测 `app/error.tsx`、`app/global-error.tsx` 均不存在。现有 `ErrorBoundary`（`components/error-boundary.tsx`）只包裹 RootLayout 内子树，无法捕获布局自身或 RSC 抛错；且在路由切换后不重置错误态。
- **实施方案**：
  1. 选型：Next.js App Router 内建 `error.tsx` / `global-error.tsx` 约定，无需新增依赖。
  2. 新增 `app/error.tsx`（`'use client'`，提供 `reset()` 按钮，文案走 `t()` 或内置中文回退）。
  3. 新增 `app/global-error.tsx`（替换 `<html>/<body>`，仅用内联样式避免依赖全局 CSS）。
  4. 为 class `ErrorBoundary` 接入 `usePathname` 重置：将其拆为客户端包装组件，路由变化时 `setState({ hasError: false })`。
  5. 补 Vitest 组件测试（需引入 `@testing-library/react`，见 OPT-06）。
- **预期效果**：RSC/布局错误的可见恢复率从 0% → 100%；用户无需手动刷新即可重试；错误态跨路由残留问题消除。
- **优先级**：P1　|　**任务 ID**：[`OPT-01`](./tasks-done.md)

### OPT-02　统一 Node 版本规范

- **问题背景**：`package.json engines.node = ">=24.15.0"`、`.nvmdrc = 26.13.1`、CI `node-version: '24'` 三处不一致；开发者按 `.nvmdrc` 用 26.x、CI 用 24.x，可能出现本地通过而 CI 失败或反之。
- **实施方案**：
  1. 选型：以 Next 16 官方支持的 LTS 为准，统一到 **Node 24 LTS**（或团队确认的 26 LTS），不使用浮动 `'24'` 之外的第二套值。
  2. 修改 `.nvmdrc` 为同一主版本（如 `24.x.x`），`package.json engines` 同步为 `>=24.x.x`。
  3. CI `node-version` 改为具体小版本（如 `'24.15.0'`）并启用 `cache: npm`。
  4. 本地执行 `npm ci && npm run build` 与 CI 同版本验证。
- **预期效果**：环境不一致导致的构建失败降为 0；安装/构建时间可复现；新人上手无需猜版本。
- **优先级**：P1　|　**任务 ID**：[`OPT-02`](./tasks-done.md)

## 4. P2 优化建议

### OPT-03　将全量数据移出 `public/`

- **问题背景**：`public/data/routers.json`（约 222 KB）可直接通过 `GET /data/routers.json` 访问（见 [04 API](./04-api.md)）。虽非敏感数据，但对外暴露完整数据集与产品链接，且服务端 import 路径与静态服务路径耦合。
- **实施方案**：
  1. 选型：将源数据移至仓库内非公开目录 `data/routers.json`（或 `app/lib/data/routers.json`）。
  2. 更新 `app/lib/data.ts` 与 `scripts/build-router-index.mjs` 的读取路径。
  3. 在 [04 API](./04-api.md) 与 `openapi.yaml` 中移除该端点，并更新 `docs/01-overview.md` §4.2。
  4. 确认 CI 数据一致性检查仍指向新路径。
- **预期效果**：对外 HTTP 可枚举数据面减少 1 个端点；避免整库被抓取；构建时仍零额外请求。
- **优先级**：P2　|　**任务 ID**：[`OPT-03`](./tasks-done.md)

### OPT-04　补充三语 `hreflang` 标注

- **问题背景**：`app/layout.tsx` 的 `metadata.alternates` 仅有 `canonical`，`openGraph.locale` 固定为 `zh`。站点支持三语但页面 URL 相同，`hreflang` 可帮助搜索引擎理解语言版本关系。
- **实施方案**：
  1. 选型：采用 Next.js `metadata.alternates.languages`（`zh`/`zh-Hant`/`en`）；因三语共用同一 URL，指向自身并用 `HTML_LANG` 区分；若后续引入 locale 路由前缀则改为独立 URL。
  2. 在 `next.config.ts` 或 `lib/site.ts` 定义语言到 URL 的映射函数。
  3. 为详情页 `generateMetadata` 同步注入 alternates。
  4. 用 curl 检查 `<link rel="alternate" hreflang>` 输出。
- **预期效果**：多语言搜索结果的正确语言版本命中率提升（定性；可用 Search Console 的「国际定位」报告前后对比量化）。
- **优先级**：P2　|　**任务 ID**：[`OPT-04`](./tasks-done.md)

### OPT-05　扩展测试覆盖口径

- **问题背景**：Vitest `coverage.include` 仅含 6 个 `app/lib/*` 文件；组件、Context、Hook 均无自动化测试。当前 80% 覆盖率门禁不能反映真实质量。
- **实施方案**：
  1. 选型：引入 `@testing-library/react` + `@testing-library/user-event`（jsdom 已在 devDependencies）。
  2. 为 `useStoredState`、`TranslationContext`、`ComparisonContext`、`Reviews`、筛选/分页交互补组件测试。
  3. 分批扩展 `coverage.include`：先加到 `app/hooks/*`、`app/context/*`，再逐步纳入组件。
  4. 阈值维持 80%，按批次上调到 85%。
- **预期效果**：受测文件数从 6 → ≥15；回归缺陷发现提前到 PR 阶段；覆盖率数字具备代表性。
- **优先级**：P2　|　**任务 ID**：[`OPT-05`](./tasks-done.md)

### OPT-06　配置安全响应头（CSP 等）

- **问题背景**：`next.config.ts` 无 `headers()`；页面含内联引导脚本与 JSON-LD（`dangerouslySetInnerHTML`），无 CSP 时一旦出现注入点危害更大。
- **实施方案**：
  1. 选型：Next.js `headers()` + nonce 或 hash 策略；先以 `Content-Security-Policy-Report-Only` 灰度。
  2. 配置 `default-src 'self'`、`script-src 'self' 'nonce-…'`（引导脚本与 JSON-LD 需携带 nonce）、`img-src 'self' data:`、`style-src 'self' 'unsafe-inline'`（Tailwind 运行时样式）。
  3. 补充 `X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`Permissions-Policy`。
  4. 在 staging 验证无控制台 CSP 违规后切换为强制执行。
- **预期效果**：XSS 可利用面显著下降；安全扫描（如 Mozilla Observatory）评分提升；运行时零功能回归为目标。
- **当前状态（2026-12-02）**：已落地并升级为生产强制 CSP；开发环境保留 Report-Only。受内联引导脚本限制，`script-src` 仍含 `'unsafe-inline'`，后续可改为 nonce/hash 进一步收紧。
- **优先级**：P2　|　**任务 ID**：[`OPT-06`](./tasks-done.md)

### OPT-07　存储写入失败的统一用户提示

- **问题背景**：`use-stored-state.ts` 在 `storage.save()` 返回 false 时仅由 `storage.ts` 记 `console.error`；隐私模式或配额满时偏好静默丢失（评价模块已有 Toast，其他 Context 没有）。
- **实施方案**：
  1. 选型：浏览器 `CustomEvent`（零依赖），由 `ToastProvider` 监听。
  2. `useStoredState` 写回失败时 `window.dispatchEvent(new CustomEvent('routerspec:storage-error', { detail: { key } }))`。
  3. `ToastProvider` 挂载监听，调用 `showToast(t('error.storage'), 'warning')`，卸载时移除。
  4. 补单测：mock `localStorage.setItem` 抛错，验证事件与 Toast 被调用。
- **预期效果**：偏好静默丢失的工单降至接近 0；所有 Context 一致提示。
- **优先级**：P2　|　**任务 ID**：[`P2-15`](./tasks-done.md)

### OPT-08　提供容器化部署方案

- **问题背景**：`output: 'standalone'` 已启用但仓库无 `Dockerfile`，用户部署需手工复制 `public/` 与 `.next/static`，易遗漏。
- **实施方案**：
  1. 选型：多阶段 Dockerfile，`node:24-alpine` 作为 builder/runtime。
  2. 构建阶段传 `NEXT_PUBLIC_*`，执行 `npm ci && npm run build`。
  3. 运行阶段复制 standalone、`public/`、`.next/static`，以非 root 用户启动。
  4. 增加 `docker build` 冒烟验证到 [02 部署](./02-deployment.md) §5。
- **预期效果**：部署步骤从 5+ 手工命令降为 1 条 `docker run`；环境差异导致的静态资源 404 降为 0。
- **优先级**：P2　|　**任务 ID**：[`OPT-08`](./tasks-done.md)

## 5. P3 优化建议与未来展望

### OPT-09　收敛规格表双份行定义

- **背景**：`spec-table.tsx` 桌面表格与移动卡片各自定义 16 行规格（`P3-04`）；新增字段需改两处，易遗漏。
- **方案**：抽 `specRows: { labelKey, value, highlight }[]` 数据配置，表格与卡片共用 `.map()` 渲染；保留响应式样式差异在各自组件。
- **预期效果**：字段变更改动点从 2 → 1；代码行数减少约 30 行；一致性缺陷降为 0。
- **优先级**：P3　|　**任务 ID**：[`P3-04`](./tasks-done.md)

### OPT-10　移除 `APP_VERSION` 重复常量与版本注释漂移

- **背景**：`constants.ts` 的 `APP_VERSION = '0.13.24'` 与 `package.json` 重复；部分文件头 `// Version: v0.13.23` 已漂移。
- **方案**：`version.ts` 仅用 `NEXT_PUBLIC_APP_VERSION`（构建期注入），删除常量副本；用脚本核对文件头版本，改一处刷一处。
- **预期效果**：版本号权威源唯一；文档/代码版本漂移检查通过率 100%。
- **优先级**：P3　|　**任务 ID**：[`OPT-10`](./tasks-done.md)

### OPT-11　数据驱动的 WiFi 标准选项

- **背景**：`WIFI_STANDARDS` 在 `constants.ts` 硬编码 5 档，与「品牌均由数据实算」的约定不一致。
- **方案**：从 `routerSummaries` 计算 `Array.from(new Set(...wifi_standard))` 并按固定顺序排序，保留「无」兜底；更新 `search-filters.tsx` 与 `mobile-filter-panel.tsx`。
- **预期效果**：新增标准无需改代码；筛选项与数据一致率 100%。
- **优先级**：P3　|　**任务 ID**：[`OPT-11`](./tasks-done.md)

### OPT-12　价格解析边界增强

- **背景**：`parse-price.ts` 仅取首个数字，含型号数字的价格串可能误判（`P3-07`）。
- **方案**：用显式区间正则匹配 `¥<low>-¥<high>` 或 `<low>-<high>`，失败时回退 `NaN` 并在排序中置后；补 6 个边界用例单测。
- **预期效果**：价格排序错误率降为 0（以新增用例全过为验收）；排序结果可预测。
- **优先级**：P3　|　**任务 ID**：[`P3-07`](./tasks-done.md)

### OPT-13　组件级 memo 与渲染优化

- **背景**：`RouterCard` 未 `React.memo`；`ComparisonContext` 变更时所有卡片重渲染。
- **方案**：用 `React.memo` 包裹 `RouterCard`；`isInComparison(id)` 改为集合查找 `O(1)`（当前 `includes` 为 O(n)，n ≤ 4 影响有限）；用 `useCallback` 稳定传给卡片的函数引用。
- **预期效果**：对比集合变化时重渲染卡片数从全部 → 仅变化项；列表页交互帧率提升（以 React DevTools Profiler 前后对比量化）。
- **优先级**：P3　|　**任务 ID**：[`OPT-13`](./tasks-done.md)

### OPT-14　CI 增加格式门禁与文档链接检查

- **背景**：CI 未运行 `format:check`；新增文档可能存在失效相对链接。
- **方案**：CI 增加 `npm run format:check`；用轻量脚本校验 `docs/**/*.md` 的相对链接目标存在。
- **预期效果**：格式漂移与失效链接在 PR 阶段被拦截，人工检查成本下降。
- **优先级**：P3　|　**任务 ID**：[`OPT-14`](./tasks-done.md)

### 未来展望（路线图）

| 方向             | 触发条件                             | 价值                                                     |
| ---------------- | ------------------------------------ | -------------------------------------------------------- |
| 服务端评价 API   | 用户需要跨设备/公开评价与 moderation | 从本地评价升级为共享内容；需引入数据库与鉴权，属产品决策 |
| 价格数据更新管线 | 需要定期同步行情                     | 用 CI cron + 数据源抓取生成 `routers.json`，保留人工审核 |
| 多语言独立路由   | SEO 需要 per-locale URL              | 引入 `/[locale]/` 路由与 `hreflang` 真实多 URL           |
| PWA 离线         | 移动端弱网场景                       | 基于 `manifest.json` 补 service worker 与缓存策略        |
| 性能监控         | 有真实流量后                         | 接入 RUM（如 Web Vitals 上报），量化 LCP/INP             |

## 6. 已采纳的既有改进

以下为 `code-review-2026-11-13.md` 之后已落地的修复，记录以避免重复提出：

- `check-i18n.mjs` 已支持折行词条值与引号序号键，繁中禁用词表扩充；词条数当时实测 198，当前以 `npm run check:i18n` 输出 210 为准，三语一致。
- 首页 5 个组件补 `'use client'`、繁中简体字形、筛选下拉重复 DOM id、原型 footer 畸形标签已修复（`f3e99b3`）。
- `update-version.js` 的 `openspec/` → `docs/` 路径漂移已修复。
- 服务端/客户端数据分离、JSON-LD `<` 转义、`safeExternalUrl` https 白名单、LocalStorage 校验器均已就位。

## 7. 变更记录

| 文档版本 | 日期       | 变更摘要                                                                                     |
| -------- | ---------- | -------------------------------------------------------------------------------------------- |
| 1.0      | 2026-11-25 | 首次建立：七维度评估、14 条标准化优化建议（背景/方案/量化效果/优先级）、未来展望与已采纳改进 |
| 1.1      | 2026-11-29 | 同步 v0.13.28：任务 ID 链接改指向归档文档，强化状态声明避免把历史背景误读为待办              |
| 1.2      | 2026-12-02 | 同步 v0.13.29：OPT-06 CSP 已生产强制；补当前状态与 nonce/hash 后续收紧方向                   |
| 1.3      | 2026-12-07 | 同步 v0.13.32：保留历史评估背景，标注词条数历史值与当前口径                                  |
