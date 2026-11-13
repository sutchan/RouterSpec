# RouterSpec 代码审查结论（2026-11-13）

> 审查范围：`main` 分支（HEAD `71efc84`）+ 未提交改动（`scripts/check-i18n.mjs` 修复、新增 `.nvmdrc`）。
> 维度：代码规范性、可维护性、性能、错误处理、安全性、依赖管理、文档完整性。

## 0. 总体评估

项目整体质量**良好**：已建立 CI 全链路门禁（依赖审计 / 数据一致性 / i18n 对齐 / ESLint / Stylelint / `tsc --noEmit` / 测试+覆盖率 / 生产构建），服务端/客户端数据分离到位（222 KB → 81 KB），hydration 处理规范，输入/外链/存储均有校验。

**主要短板**集中在：框架级错误处理缺位、Node 版本规范三处矛盾、全量数据不必要公开、三语 SEO 缺 `hreflang`、覆盖率口径过窄、缺少 CSP 纵深防御。以下按维度列出。

---

## 1. 错误处理与可靠性（P1）

### 1.1 缺少 App Router 框架级错误边界
- **现象**：`app/` 下不存在 `error.tsx` / `global-error.tsx` / `loading.tsx`（已确认 0 个匹配）。仅在 `app/layout.tsx:91` 手动放置了 class 组件 `ErrorBoundary`，覆盖其子树内的客户端渲染错误。
- **影响范围**：服务端组件（RSC）渲染抛错、根布局层错误、路由段错误**无法被框架捕获**，会退化为 Next 默认错误页（生产态为通用页，体验差且丢失上下文）；此外 `ErrorBoundary` 在路由切换时**不重置**，`hasError` 会跨页残留。
- **改进建议**：
  - 新增 `app/error.tsx`（客户端错误 UI，暴露 `reset()`）、`app/global-error.tsx`（包裹 `<html>/<body>` 的兜底）。
  - 为 `ErrorBoundary` 增加基于 `usePathname` 的自动 reset（路由变化时清错）。
  - 可选 `app/loading.tsx` 提升路由切换体验。
- **预期效果**：全链路错误可恢复、SSR 错误有友好降级、首屏更快。
- **优先级**：P1（高）

---

## 2. 依赖管理 / 可移植性（P1）

### 2.1 Node 版本规范三处不一致
- **现象**：
  - `package.json` → `engines.node: ">=24.15.0"`
  - `.nvmdrc` → `26.13.1`（未提交，新增）
  - `.github/workflows/ci.yml:19` → `node-version: '24'`
- **影响范围**：`>=24.15.0` 的最低要求远高于 Next 16 实际所需（通常 `>=20.9`），会拒绝标准 Node 20/22 LTS 环境；三处取值互相矛盾（CI 装 24.x 可能 `<24.15` 仅告警，本地若开启 `engine-strict` 则安装直接失败），造成协作与 CI 互相掣肘。
- **改进建议**：将 `engines` 收敛到 Next 16 真实下限（如 `>=20.9.0`），并把 `.nvmdrc` 与 CI `node-version` 对齐到同一 LTS（如 `22`）；若确因某特性需 Node 24，写明理由。
- **预期效果**：跨环境一致安装、CI/本地互不冲突。
- **优先级**：P1（高）

---

## 3. 性能与暴露面（P2）

### 3.1 全量数据文件公开却未被客户端使用
- **现象**：`public/data/routers.json`（222 KB）被 `app/lib/data.ts:7` 服务端 `import`；客户端仅用 `public/data/routers.index.json`（81 KB，`app/lib/summaries.ts`）。全仓搜索确认**没有任何**客户端 `fetch('/data/routers'`，`routers.json` 仅服务端 import + 公共托管。
- **影响范围**：每次部署都向公网暴露完整 222 KB 数据集（非敏感但属不必要暴露），可被整库抓取，浪费带宽、放大攻击面。
- **改进建议**：将 `routers.json` 移出 `public/`（如仓库根 `data/routers.json` 或 `app/lib/data/routers.json`），仅通过 import 服务端使用；同步更新 `scripts/build-router-index.mjs` 的源路径。`routers.index.json` 若也无需静态获取则一并内移。
- **预期效果**：减少不必要公开资产、缩小攻击面、构建产物更干净。
- **优先级**：P2（中）

### 3.2 RouterCard 未 memo，对比上下文变更触发整列表重渲染
- **现象**：`app/components/router-card.tsx` 未被 `React.memo` 包裹；`ComparisonProvider` 任意选中变化会更新 context value，使所有消费卡片重渲染。
- **影响范围**：当前 12–48 卡片规模可接受，但属可优化点。
- **改进建议**：用 `React.memo` 包裹 `RouterCard`；把 `isInComparison(id)` 下沉为独立子组件订阅，避免整列表重渲染。
- **预期效果**：交互更顺滑、减少无效渲染。
- **优先级**：P3（低）

---

## 4. SEO / 国际化（P2）

### 4.1 三语站点缺少 hreflang 与本地化 alternates
- **现象**：`app/layout.tsx:56` 的 `metadata.alternates` 仅有 `canonical`，无 `languages`/`hreflang`；`openGraph.locale` 写死 `'zh'`。
- **影响范围**：搜索引擎难以识别 中文/繁中/英文 三版的对应关系，同源多语言内容可能被判重复、语言版流量错配。
- **改进建议**：在 `metadata.alternates.languages` 声明 `zh`/`zh-Hant`/`en` 三套自引用 URL（需路由支持 locale 前缀或 query），并动态设置 `openGraph.locale`；若暂不做 URL 多语，至少补 `<link rel="alternate" hreflang>`。
- **预期效果**：多语言 SEO 收录与排名改善。
- **优先级**：P2（中）

---

## 5. 测试与质量度量（P2）

### 5.1 覆盖率口径偏窄、无组件 / E2E 测试
- **现象**：`vitest.config.ts` 的 `coverage.include` 仅 6 个 lib 文件；`tests/` 仅含 `lib/`。门禁显示 88% 行覆盖，但这是“仅统计指定文件”的结果，全量源码（56 个 tsx 组件、多个 context/hook）几乎未被测试。
- **影响范围**：覆盖率数字虚高，无法拦截组件/上下文回归；对比、筛选、分页等核心交互无自动化保障。
- **改进建议**：将 `coverage.include` 扩展为 `app/**/*.{ts,tsx}`（排除入口），为关键客户端逻辑补 React Testing Library 组件测试（搜索/筛选/分页/对比增删/评论提交），必要时加 Playwright E2E 覆盖主流程，并校准门禁阈值。
- **预期效果**：真实回归防护、覆盖率可信。
- **优先级**：P2（中）

---

## 6. 安全性（P2，纵深防御）

### 6.1 未配置内容安全策略（CSP）
- **现象**：`next.config.ts` 无任何自定义安全响应头；页面含内联 bootstrap 脚本（`layout.tsx:74`）与 JSON-LD。
- **影响范围**：当前用户输入（评论）经 React 转义、外链仅允许 `https:`（`router-detail-content.tsx:26`）、JSON-LD 经 `sanitizeForJsonLd`，风险低；但缺 CSP 是纵深防御短板。
- **改进建议**：通过 `next.config.ts` 的 `headers()` 增加 `Content-Security-Policy`（默认源白名单 + 允许 Next 资源与内联 nonce），并在 staging 验证；补充 `X-Content-Type-Options`、`Referrer-Policy`、`Permissions-Policy`。
- **预期效果**：显著降低 XSS 影响面。
- **优先级**：P2（中）

### 6.2 依赖漏洞
- **现象**：`npm audit` 0 high、8 moderate，均来自 `eslint-config-next` 的上游**构建期**依赖。
- **影响范围**：不进入生产运行时，风险低；门禁用 `--audit-level=high` 不阻断，符合预期。
- **改进建议**：跟踪 `eslint-config-next` 升级；当前无需动作，记录即可。
- **优先级**：P3（已知、可接受）

---

## 7. 可维护性（P3 多项）

### 7.1 文件头版本注释漂移
- **现象**：多数文件含 `// Version: v0.13.24`；但 `error-boundary.tsx`、`reviews.tsx` 仍为 `v0.13.23`，已与实际版本脱节。
- **影响范围**：手工维护的版本注释必然漂移，无机器校验、无价值，反而误导。
- **改进建议**：批量移除各文件 `// Version:` 行（版本唯一来源已是 `package.json` + 构建期注入）。
- **优先级**：P3（低）

### 7.2 冗余的 APP_VERSION 常量副本
- **现象**：`app/lib/constants.ts:6` 的 `APP_VERSION='0.13.24'` 与 `package.json` 重复；`app/lib/version.ts:17` 用 `NEXT_PUBLIC_APP_VERSION ?? APP_VERSION`。
- **影响范围**：升级版本若只改 package.json，页脚回退值停留旧版，与“版本号单一来源”原则相悖。
- **改进建议**：让 `version.ts` 直接读取 `package.json`（同 `next.config.ts` 做法）或回退空串，删除 `constants.APP_VERSION`。
- **优先级**：P3（低）

### 7.3 WIFI_STANDARDS 硬编码 vs 数据派生
- **现象**：`constants.WIFI_STANDARDS` 硬编码五档，被 `search-filters.tsx:124` 与 `mobile-filter-panel.tsx:91` 用于筛选项；而 `summaries.ts` 注释声明“WiFi 标准由数据实算”。
- **影响范围**：数据中出现新 WiFi 标准时筛选器不会自动出现该项（需同步改常量），与“不维护硬编码清单”目标不一致。
- **改进建议**：与 brands 一致从 `routerSummaries` 实算去重集合（保留排序与“无”兜底），或明确注释“筛选器为人工精选列表”。
- **优先级**：P3（低）

### 7.4 其他小项
- **部署**：已配 `output:'standalone'` 但无 `Dockerfile`/部署文档 → 补最小 `Dockerfile` + 简短部署说明。P3
- **CI**：未含 `format:check`（prettier）门禁，依赖本地 lint-staged → 建议补充统一格式。P3
- **死参数**：`getRouterImage(routerId, brand, model)` 的 `routerId`/`model` 为 `void` 死参数，仅留兼容签名 → 清理或真正按机型取图。P3
- **ErrorBoundary 不重置**：见 1.1。P1
- **生产日志**：`storage.ts`/`error-boundary.tsx`/`use-share.ts` 的 `console.error` 属合理错误记录，暂无遥测（可后续接错误上报）。P3

---

## 8. 文档完整性（良好，少量缺口）

- **已具备**：`README.md`/`README_EN.md` 双语、`CHANGELOG.md`、23 篇 `docs/`（含 specs/tasks）、`prototype/` 原型与说明、`LICENSE`（MIT）、`manifest.json` 存在（无失效链接）。
- **缺口**：无 `CONTRIBUTING.md`、无部署文档（见 7.4）、`scripts/update-version.js` 的覆盖点 5 仍写死旧路径 `openspec/project.md`（已迁移为 `docs/project.md`，脚本有容错不报错但静默失效）。

---

## 9. 已具备的良好实践（保持）

- hydration 规范：`useState` 默认 + `useEffect` 恢复 + `suppressHydrationWarning`（`layout.tsx:72`）。
- 安全输入：评论长度限制（`reviews.tsx:16-17`）、`localStorage` 全量校验器（`storage.ts`）、外链 `https:` 白名单（`router-detail-content.tsx:26`）、JSON-LD `sanitizeForJsonLd`。
- 服务端/客户端数据分离（222 KB → 81 KB 精简索引）。
- CI 全链路门禁完整；三语回退链（`translation-context.tsx`）；无障碍（skip link、`aria-*`、`maximumScale` 允许缩放）。
- 依赖版本较新且经审计。

---

## 10. 改进清单（按优先级）

| # | 维度 | 问题 | 优先级 | 预期效果 |
|---|---|---|---|---|
| 1 | 错误处理 | 缺 `error.tsx`/`global-error.tsx`，ErrorBoundary 不重置 | P1 | 全链路错误可恢复、SSR 友好降级 |
| 2 | 依赖 | Node 版本三处矛盾（engines/`.nvmdrc`/CI） | P1 | 跨环境一致安装、消除阻塞 |
| 3 | 性能/安全 | `routers.json` 公开却未用 | P2 | 缩小暴露面、节省带宽 |
| 4 | SEO/i18n | 缺 `hreflang`/本地化 alternates | P2 | 多语言收录与排名改善 |
| 5 | 测试 | 覆盖率口径过窄、无组件/E2E | P2 | 真实回归防护、覆盖率可信 |
| 6 | 安全 | 未配 CSP 等响应头 | P2 | 降低 XSS 影响面 |
| 7 | 可维护性 | 文件头 `// Version` 漂移 | P3 | 消除噪声 |
| 8 | 可维护性 | `APP_VERSION` 冗余副本 | P3 | 版本单一来源 |
| 9 | 一致性 | `WIFI_STANDARDS` 硬编码 | P3 | 数据驱动一致 |
| 10 | 部署 | 缺 `Dockerfile`/部署文档 | P3 | 部署可复现 |
| 11 | 性能 | `RouterCard` 未 memo | P3 | 减少无效渲染 |
| 12 | 工程化 | CI 缺 `format:check`；死参数；遥测 | P3 | 统一格式、代码整洁 |

> 说明：P1 两项建议在本轮或下轮优先处理（阻塞协作/可靠性）；P2 为质量与安全的明显短板；P3 可在日常重构中顺手清理。本次审查**未改动任何源码**，仅产出结论。
