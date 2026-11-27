# 长期记忆（MEMORY.md）— 权威索引

> 最后核对：2026-11-22（v0.13.24）。规则：**先核对仓库实际状态再引用记忆**；已推翻的结论不留在本文件。
> 历史会话日志见同目录日期文件；2026-08 旧日志已压缩为 `archive-2026-08.md`。

## 1. 硬性要求（用户明确下达，永久有效）

- **容器语义化 id**（2026-08-10 起）：所有 UI 容器（根布局块/卡片/网格/列表/弹层/设置控件等）必须加 kebab-case 语义化 `id`；多处实例化组件（如 `filter-dropdown.tsx`）用 `useId()` 生成唯一后缀；ui 原子组件、纯 Provider、Schema `<script>`、纯交互元素不打 id。
- **提交推送必须走 https + 代理**（直连 github.com:443 失败）：`git -c http.proxy=http://192.168.10.100:20172 -c https.proxy=http://192.168.10.100:20172 push origin main`。
- **不改 git config**；仓库未配置身份时用 `GIT_AUTHOR_*`/`GIT_COMMITTER_*` 环境变量。

## 2. 版本与发布约定

- **版本号单一来源**：`package.json`；升级用 `node scripts/update-version.js <ver>`（覆盖 app 头注释/package.json/APP_VERSION/README/docs/project.md/prototype/CHANGELOG 顶部小节）。
- **默认「仅改动文件更新头注释」**；用户明确要求统一时全项目对齐。当前 v0.13.24。
- **冻结历史快照，永不改写旧版本号**：`CHANGELOG.md`、`docs/code-review-*.md`、`reports/`。
- **文档/记忆类纯整理不 bump 版本**（2026-11-22 先例）。
- 历史教训：连续多次 bump 会把 CHANGELOG 旧小节标题顶替串味，需手动重整归属（见 archive-2026-08）。

## 3. 目录与文档规则

- **`openspec/` 已迁移至 `docs/`**（规范主文件 `docs/project.md`）。**OpenSpec CLI 三阶段提案工作流已于 2026-11-22 停用**（CLI 不存在、changes/ 仅空归档）；改为「specs + 代码 + CHANGELOG 三同步」，spec 格式（Requirement/Scenario）保留。任何脚本/文档引用一律指向 `docs/`。
- `docs/changes/` 工作流停止后应保持为空；`docs/changes/archive/` 空目录已于 2026-11-22 删除。
- 项目协作指南见 `docs/AGENTS.md`（2026-11-22 重写为项目专属指南）。

## 4. 分支策略

| 分支 | 状态 | 结论 |
| --- | --- | --- |
| `main` | 唯一主线（origin/main 同步） | 所有工作基于 main |
| `dev` | 废弃（停 v0.7.1，落后 80+ 提交，merge-base 2026-05-09） | 不合并 |
| `origin/trae/solo-agent-2QEdzE` | 废弃临时分支（反向合并会删组件/记忆） | 不合并 |

## 5. 工程门禁

- CI（`.github/workflows/ci.yml`）：audit(high) → build:data 一致性 → check:i18n → lint → lint:css → typecheck → test:coverage(≥80%) → build。**不含 format:check**（prettier 由 husky+lint-staged 提交时执行）。
- `.prettierignore` 排除生成物/prototype 原型/历史报告/记忆目录——**prototype HTML/MD 是手工排版，禁止全量 prettier**（会产生 2000+ 行噪音 diff）。
- 数据管线：`routers.json`（全量，仅服务端）→ `scripts/build-router-index.mjs` → `routers.index.json`（客户端精简索引）；数量演进 103→96→133→151→155，一律动态计算，文档禁止硬编码。
- `scripts/check-i18n.mjs` 的词条解析支持 prettier 折行值（2026-11-13 修复，未提交）。

## 6. 环境与工具坑（本机）

- 长命令/多输出命令可能被转入后台且**结果不可见**：把逻辑写入 `.tmp/*.mjs` 脚本落盘执行，结果写文件后再读；`.tmp/` 用完即删。
- PowerShell 内联 node 读 UTF-8 BOM 文件报 `Unexpected token`，须用脚本文件；`ConvertTo-Json` 会破坏 JSON 缩进。
- 中文 commit message 用 `git commit -F <文件>` 传递，避免编码问题。
- `tsc` 用 `npm run typecheck`；直连兜底 `node node_modules/typescript/bin/tsc --noEmit`。
- 2026-11-22 修复 `update-version.js` 潜在 bug：docs 表格正则因 prettier 对齐空格静默失配 → 已改为容忍任意空白，并兼容 `**版本**:` 与 `| 版本 |` 两种形态。

## 7. 索引：日期日志

- `2026-11-22.md` — 文档体系重组 + 近期会话（11-09 审查 / 11-13 清理）补记
- `2026-11-19.md` — 全量代码审查整改（提交 f3e99b3，已推送）
- `archive-2026-08.md` — 2026-08 会话压缩归档（多数结论已失效，仅历史查阅）
