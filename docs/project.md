# RouterSpec 项目约定

> 本文件是项目的**规范主文件**（原 `openspec/project.md`，目录已迁移至 `docs/`）。
> 设计规范权威来源为 `prototype/design-system.md`；版本历史权威来源为 `CHANGELOG.md`。

## 1. 项目概述

| 项       | 值                                                                               |
| -------- | -------------------------------------------------------------------------------- |
| 项目名称 | RouterSpec                                                                       |
| 版本     | v0.13.56                                                                         |
| 描述     | 路由器硬件参数查询与对比网站，支持多品牌横向对比                                 |
| 技术栈   | Next.js 16（App Router）+ React 19 + TypeScript strict + Tailwind CSS 4 + Vitest |
| 国际化   | 三语：简体中文 `zh`（默认）→ 繁体中文 `zh-Hant` → 英文 `en`，缺失词条回退简中    |
| 演示地址 | https://router.appti.cn/                                                         |

**机型与品牌数量动态计算**（`app/lib/data.ts` 读取 `data/routers.json`），所有文档**禁止硬编码数量**。

## 2. 目录结构（唯一权威树）

```
/（仓库根）
├── app/                          # Next.js App Router 应用
│   ├── layout.tsx                # 根布局：Provider 树 + Header/Footer + JSON-LD + 主题引导脚本
│   ├── page.tsx                  # 首页（组装 home/ 各 section）
│   ├── not-found.tsx             # 404 页面
│   ├── robots.ts / sitemap.ts    # SEO
│   ├── globals.css               # 全局样式（Tailwind 4 + Apple 风格）
│   ├── styles/utilities.css      # 拆分出的工具类样式
│   ├── compare/                  # 对比页
│   ├── routers/                  # 列表页 routers/page.tsx + use-router-list-state.ts、详情页 routers/[id]/（SSG）
│   ├── usage/  disclaimer/       # 使用说明 / 免责声明
│   ├── components/               # 业务组件（header/footer/router-card/router-card-specs/spec-table/skip-link/…）
│   │   ├── home/                 # 首页 section 组件
│   │   ├── settings/             # 设置面板控件
│   │   ├── json-ld/              # 站点 / 产品结构化数据分模块
│   │   └── ui/                   # shadcn/ui 原子组件（badge/button/card/dialog/dropdown-menu/input）
│   ├── context/                  # 5 个 Context（见 §4）
│   ├── hooks/                    # use-click-outside / use-router-engagement / use-share / use-stored-state
│   └── lib/                      # 工具与数据层
│       ├── data.ts               # 服务端全量数据（禁止被 'use client' 导入）
│       ├── summaries.ts          # 客户端精简索引（routers.index.json）
│       ├── i18n/                 # 语言包 zh/ zh-Hant/ en/（各 index + part-a~d + brand-detail）+ config/types
│       ├── types/                # router.ts（全量）与 router-summary.ts（索引）
│       ├── storage.ts            # LocalStorage 抽象（createStorage + validator）
│       ├── constants.ts / site.ts / version.ts / brand-config.ts
│       └── router-query.ts / parse-price.ts / router-image-map.ts / router-images.ts / utils.ts
├── docs/                         # 项目规范与文档（本目录，原 openspec/）
│   ├── project.md                # 项目约定（本文件）
│   ├── AGENTS.md                 # AI 协作指南
│   ├── coverage-analysis.md      # 规范覆盖分析
│   ├── router-images.md          # 官网机型图 / Vercel Blob 方案
│   ├── tasks.md / tasks-done.md  # 任务清单与归档
│   ├── code-review-*.md          # 审查报告（冻结历史快照，禁止改写）
│   ├── changes/archive/          # 变更提案归档（工作流已停用，仅存档）
│   └── specs/<capability>/spec.md  # 19 个功能规范
├── prototype/                    # 设计规范三件套 + 4 个原型 HTML + README
├── public/                       # 静态资源
│   ├── data/routers.index.json   # 精简索引（由 scripts/build-router-index.mjs 生成）
│   ├── images/routers/*.svg      # 品牌主图（离线 SVG）
│   └── icon.svg / logo.svg / manifest.json
├── data/                         # 全量数据源（仅服务端 import）
├── scripts/                      # update-version.js / check-i18n.mjs / check-doc-links.mjs / build-router-index.mjs
├── tests/                        # Vitest 单测（lib / hooks / components）
├── .github/workflows/ci.yml      # CI 门禁
└── package.json / tsconfig.json / next.config.ts / eslint|stylelint|prettier|lint-staged / vitest.config.ts
```

## 3. 架构与数据流

### 3.1 数据分层（关键约束）

| 层     | 模块                   | 数据                                              | 使用方                       |
| ------ | ---------------------- | ------------------------------------------------- | ---------------------------- |
| 服务端 | `app/lib/data.ts`      | `data/routers.json` 全量（约 211 KB，不对外暴露） | RSC（layout/sitemap/详情页） |
| 客户端 | `app/lib/summaries.ts` | `routers.index.json` 精简索引（约 81 KB）         | `'use client'` 组件          |

- **约束**：`'use client'` 组件禁止 import `data.ts`（会进入客户端 Bundle）；客户端一律走 `summaries.ts`。
- 索引由 `npm run build:data` 生成，CI 校验与源数据一致。
- 页面共用逻辑（筛选/排序/分页）收敛在 `app/lib/router-query.ts`。

### 3.2 Hydration 模式

所有本地偏好统一走 `app/hooks/use-stored-state.ts`：SSR 与客户端首帧使用确定性默认值，挂载后（`useEffect`）再恢复 localStorage 偏好；根布局 `<head>` 注入同步引导脚本先行设置主题与语言，`<html suppressHydrationWarning>` 兜底。禁止在渲染期直接读 `localStorage`。

## 4. 状态管理（5 个 Context）

| Context              | 职责                                  | API 要点                                                                               | 持久化键                        |
| -------------------- | ------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------- |
| `ComparisonContext`  | 对比列表（上限 4）                    | `addRouter/removeRouter/clearComparison/isInComparison`；支持 `/compare?ids=` 落地合并 | `routerspec_comparison_routers` |
| `TranslationContext` | 三语切换                              | `t(key)`（缺失回退简中）、`interpolate`、`setLocale`                                   | `routerspec_locale`             |
| `ThemeContext`       | 深/浅主题                             | `theme/setTheme/toggleTheme`                                                           | `routerspec_theme`              |
| `SettingsContext`    | 应用设置（7 项，见 §8 settings 规范） | `showModelImage/defaultSort/pageSize/compactDensity/reduceMotion` 及对应 setter        | `routerspec_settings`           |
| `ToastContext`       | 消息提示                              | `showToast(message, type)`                                                             | 不持久化                        |

所有存储读写必须经 `app/lib/storage.ts` 的 `createStorage` + 类型校验器，禁止裸 `localStorage` 调用。

## 5. 开发约定（规范条目）

| #   | 规范                  | 适用范围                                            | 约束说明                                                                                                                                                                         | 优先级     |
| --- | --------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 1   | 版本号单一来源        | 全项目                                              | `package.json` 为唯一权威源；升级用 `node scripts/update-version.js <ver>`，页脚回退值直接读取该文件，不维护常量副本；Node 基线为 `24.x`（Vercel 项目设置、CI 与 Docker 同版本） | P0         |
| 2   | 冻结历史快照          | `CHANGELOG.md`、`docs/code-review-*.md`、`reports/` | 永不改写其中的旧版本号与历史记录                                                                                                                                                 | P0         |
| 3   | 容器语义化 id         | `app/**/*.tsx` 布局容器                             | kebab-case 语义 id；多处实例化组件用 `useId()` 唯一后缀；ui 原子组件/Provider/纯交互元素不打 id                                                                                  | P0（硬性） |
| 4   | i18n 全覆盖           | 所有用户可见文案                                    | 一律 `t()`/`interpolate()`，禁止硬编码 UI 文案；新增键三语对称（`check:i18n` 门禁）                                                                                              | P0         |
| 5   | 服务端/客户端数据边界 | `app/lib/data.ts`                                   | 见 §3.1                                                                                                                                                                          | P0         |
| 6   | LocalStorage 类型安全 | 全部本地持久化                                      | `createStorage` + validator；键统一 `LOCAL_STORAGE_KEYS` 前缀 `routerspec_`                                                                                                      | P1         |
| 7   | 文件行数上限          | `app/**/*.{ts,tsx,css}`                             | ≤200 行（i18n 语言包等数据型文件豁免）；拆分按职责                                                                                                                               | P1         |
| 8   | 注释语言与头注释      | `app/`、`scripts/`                                  | 中文注释；文件头 `// Filename: <path>` + `// Version: v<semver>`（CSS 用块注释）                                                                                                 | P2         |
| 9   | 样式规范              | 组件样式                                            | Tailwind 工具类 + Apple 风格；权威细节见 `prototype/design-system.md`                                                                                                            | P2         |
| 10  | 提交信息              | git                                                 | Conventional Commits（`feat/fix/refactor/chore/docs(scope): …`），中文描述                                                                                                       | P2         |

> 冲突裁决：用户指令 > 本文件 > `prototype/` 设计规范 > 历史记忆。设计规范与 specs 不一致时，以设计规范为准并回写同步 specs。

## 6. 设计风格（摘要）

完整规范见 `prototype/design-system.md`（权威）、`component-library.md`、`interaction-standards.md`。要点：

- **色彩**：品牌色 `brand-50`~`brand-900`（主 CTA `bg-brand-600`）；深色模式 `zinc-950/900` 层次。
- **动效**：`slideUp`/`fadeIn`/`scaleIn` 三种基础动画 + `stagger-1`~`stagger-6` 延迟；尊重 `prefers-reduced-motion` 与设置项 `reduceMotion`。
- **质感**：磨砂玻璃 `backdrop-blur-xl`（导航/对比栏/弹窗）；卡片 `rounded-2xl`、CTA `rounded-full`、`card-hover` 悬停。
- **无障碍**：`:focus-visible` 焦点环、aria 标签、跳转正文链接、触控目标 ≥44px。

## 7. 工程与门禁

### 7.1 脚本

| 脚本                              | 用途                                                                                                                                                        |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/update-version.js <ver>` | 参数化升级版本戳（app 头注释/package.json/README/docs/project.md/prototype/CHANGELOG 顶部）；docs-only 升级只同步展示位，源码头注释按「仅改动文件更新」处理 |
| `scripts/check-i18n.mjs`          | 三语词条键集合一致 + 繁中简体字形拦截（CI 门禁）                                                                                                            |
| `scripts/check-doc-links.mjs`     | Markdown 相对链接有效性校验（`npm run lint:docs`，CI 门禁）                                                                                                 |
| `scripts/build-router-index.mjs`  | 从 `routers.json` 生成精简索引（CI 校验一致性）                                                                                                             |

### 7.2 质量门禁

CI（`.github/workflows/ci.yml`）依次执行：`npm audit --audit-level=high` → `build:data` + git diff 一致性 → `check:i18n` → `lint:docs` → `format:check` → `lint`（ESLint）→ `lint:css`（Stylelint）→ `typecheck`（tsc strict）→ `test:coverage`（四项阈值均为 85%）→ `build`（生产构建）。

本地约定：提交前按同一顺序全量跑一遍；husky + lint-staged 在提交时执行 prettier，CI 仍独立运行 `format:check`。**prototype/ HTML/MD 为手工排版，禁止全量 prettier**（`.prettierignore` 已排除）。

## 8. 功能规范清单

| 功能 ID                                  | 描述                                                           | 状态   |
| ---------------------------------------- | -------------------------------------------------------------- | ------ |
| router-list                              | 列表展示、品牌/标准筛选、排序、搜索、分页                      | 已实现 |
| router-detail                            | 详情展示、用户评价、添加对比、分享                             | 已实现 |
| comparison                               | 对比管理、差异高亮、分享链接落地                               | 已实现 |
| home-page                                | 首页 Hero/统计/特性/品牌展示/热门推荐                          | 已实现 |
| settings                                 | 应用设置面板（7 项：外观/语言/主图/排序/每页数/紧凑/减少动画） | 已实现 |
| reviews                                  | 评价系统（1-5 星、点赞、服务端共享与本人删除）                 | 已实现 |
| i18n                                     | 三语支持与回退链                                               | 已实现 |
| navigation                               | 顶部导航、对比栏、移动端适配                                   | 已实现 |
| footer                                   | 页脚、统计、版本标识                                           | 已实现 |
| search                                   | 下拉搜索、防抖、空结果处理                                     | 已实现 |
| theme                                    | 深色/浅色主题                                                  | 已实现 |
| toast                                    | 消息提示                                                       | 已实现 |
| error-boundary                           | 错误边界                                                       | 已实现 |
| usage-page / disclaimer-page / not-found | 辅助页面                                                       | 已实现 |
| seo                                      | Sitemap、Robots、JSON-LD、元数据                               | 已实现 |
| storage / constants                      | 基础设施                                                       | 已实现 |

各功能详细需求与场景见 `docs/specs/<功能 ID>/spec.md`；规范格式统一为 `### Requirement:` + 至少一个 `#### Scenario:`（WHEN/THEN/AND）。

## 9. 设计规范文档

以下设计文档与 specs 共同构成项目设计标准，代码实现必须与两者保持一致：

| 文档             | 路径                                 | 版本     |
| ---------------- | ------------------------------------ | -------- |
| 设计系统规范     | `prototype/design-system.md`         | v0.13.56 |
| 组件库规范       | `prototype/component-library.md`     | v0.13.56 |
| 交互标准         | `prototype/interaction-standards.md` | v0.13.56 |
| 高保真原型（主） | `prototype/prototypes.html`          | v0.13.56 |
| 详情页原型       | `prototype/router-detail.html`       | v0.13.56 |
| 对比页原型       | `prototype/compare.html`             | v0.13.56 |
| 组件库规范预览   | `prototype/wireframes.html`          | v0.13.56 |

> **重要**: 当设计规范与 specs 出现不一致时，以设计规范（design-system.md）为准，并及时回写 specs 保持同步。

## 10. 版本历史

完整版本历史以 [`CHANGELOG.md`](../CHANGELOG.md) 为唯一权威来源，本文件不再重复维护。

近期主线（详见 CHANGELOG）：未发版批次（2026-11-30）全站内容宽度统一与页面 UI/移动端交互优化；v0.13.28 文档事实/版本口径全面校准与锁文件版本字段修复；v0.13.27 统一内容容器宽度与边距；v0.13.26 任务文档终态校准与格式修复；v0.13.25 错误边界/数据内移/hreflang/安全头/文档门禁；v0.13.24 全量审查整改（hydration/SEO/数据瘦身/三语/CI 门禁）；v0.13.22 容器语义化 id 整改；v0.13.20 设置面板整合外观/语言；v0.13.16 结构化数值字段与分享/主图开关。

## 11. 记忆与协作

- **记忆文档**：`.codebuddy/memory/` — `MEMORY.md` 为长期偏好与约定索引（权威），日期日志记录会话决策与教训；整理规则见 `docs/AGENTS.md`。
- **AI 协作指南**：`docs/AGENTS.md`（任务流程、门禁、环境注意事项）。
- 变更提案工作流（原 OpenSpec CLI 三阶段流程）已停用：功能变更直接同步「specs + 代码 + CHANGELOG」，无待处理变更时 `docs/changes/` 保持为空。
