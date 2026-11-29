# RouterSpec AI 协作指南（AGENTS.md）

> 本文件指导 AI 编程助手在本仓库内高效、合规地工作。
> 原 OpenSpec CLI 三阶段工作流已停用（`openspec/` 已迁移为 `docs/`，CLI 与 `changes/` 提案目录不再使用）；规范驱动开发的原则保留，流程简化为「specs + 代码 + CHANGELOG 三同步」。

## 1. 文档体系地图

| 路径                                | 角色                                      | 维护规则              |
| ----------------------------------- | ----------------------------------------- | --------------------- |
| `docs/project.md`                   | 项目约定主文件（目录/架构/开发约定/门禁） | 随结构性变化更新      |
| `docs/specs/<capability>/spec.md`   | 功能规范 = 当前事实（19 个）              | 功能变更时同步更新    |
| `docs/coverage-analysis.md`         | 规范覆盖分析                              | 新增/删除 spec 时复核 |
| `docs/tasks.md` / `tasks-done.md`   | 任务清单与归档（唯一任务来源）            | 完成即归档，留时间戳  |
| `docs/code-review-*.md`、`reports/` | 审查报告快照                              | **冻结，禁止改写**    |
| `CHANGELOG.md`                      | 版本历史唯一权威来源                      | 每次版本变更新增小节  |
| `prototype/` 三件套 + 4 个 HTML     | 设计规范与原型                            | 与代码保持一致        |
| `.codebuddy/memory/`                | 项目记忆（见 §6）                         | 会话结束沉淀          |

## 2. 任务前检查清单

- [ ] 阅读 `docs/project.md`（约定）与相关 `docs/specs/<capability>/spec.md`
- [ ] `git status` / `git log` 确认基线：**会话间隙常有外部并行改动，先核对再动手**
- [ ] 检查 `docs/tasks.md` 是否已有对应任务条目
- [ ] 全文搜索用 `rg`；规范检索用 `rg -n "Requirement:|Scenario:" docs/specs`

## 3. 工作流程

### 3.1 变更分级

```
新请求？
├─ Bug 修复（恢复既有 specs 描述的行为）？ → 直接修复
├─ 错别字 / 格式 / 注释 / 依赖升级（非破坏）？ → 直接修复
├─ 新功能 / 破坏性变更 / 架构调整？ → 先更新或新增 spec，再实现
└─ 不确定？ → 先补 spec（更安全）
```

### 3.2 三同步原则（替代原提案流程）

功能落地时必须同步更新三处，缺一即视为未完成：

1. **specs**：新增 `docs/specs/<capability>/spec.md` 或修改现有文件；格式为 `### Requirement:` + 至少一个 `#### Scenario:`（`- **WHEN** / **THEN** / **AND**`）；使用 SHALL/MUST 表述规范性需求。
2. **代码**：按 specs 实现，遵守 `docs/project.md` §5 开发约定。
3. **CHANGELOG**：新增版本小节记录变更；版本号 bump 用 `node scripts/update-version.js <ver>`（package.json 为唯一权威源）。

### 3.3 spec 命名

- 功能目录：名词/动宾 kebab-case，单一职责（如 `router-list`、`settings`）。
- 修改现有需求时粘贴完整需求块（标题 + 全部场景），避免归档丢细节。

## 4. 质量门禁（提交前必须全绿）

| 门禁                       | 命令                                                   |
| -------------------------- | ------------------------------------------------------ |
| ESLint                     | `npm run lint`                                         |
| Stylelint                  | `npm run lint:css`                                     |
| TypeScript strict          | `npm run typecheck`                                    |
| 单测 + 覆盖率（≥85%）      | `npm run test:coverage`                                |
| 三语词条                   | `npm run check:i18n`                                   |
| 文档链接                   | `npm run lint:docs`                                    |
| Prettier 格式              | `npm run format:check`                                 |
| 数据索引一致性             | `npm run build:data`（CI 校验 git diff）               |
| 依赖审计                   | `npm audit --audit-level=high`                         |
| 生产构建                   | `npm run build`                                        |
| 格式（husky + CI 双门禁）  | `npm run format:check`；**prototype/ 禁止全量格式化** |

## 5. 硬性约定速查

- 容器语义化 `id`（多处实例化用 `useId()`）— 见 `docs/project.md` §5 条目 3。
- 文件 ≤200 行（数据型文件豁免）；中文注释；头注释 `// Filename: …` + `// Version: vX.Y.Z`。
- 客户端组件禁止 import `app/lib/data.ts`（服务端专用）。
- localStorage 读写必须走 `createStorage` + validator。
- 版本戳默认「仅改动文件更新」；用户明确要求时全项目统一；冻结快照永不改写。
- 不删除 `RouterSpec.code-workspace`；不在 `.github/` 下新建 readme。
- 一次性脚本用后即删（放 `.tmp/`，该目录不入库）。

## 6. 记忆文档维护

位置：`.codebuddy/memory/`（已入 git，`.prettierignore` 排除其格式化）。

| 文件            | 用途                                               |
| --------------- | -------------------------------------------------- |
| `MEMORY.md`     | 长期偏好与约定的**权威索引**，按主题归类、标注时效 |
| `YYYY-MM-DD.md` | 当日会话日志：决策、根因、教训（简明、可检索）     |
| `archive-*.md`  | 早期日志压缩归档，多数结论已失效，仅作历史查阅     |

规则：新会话优先读 `MEMORY.md`；写入时**先核对仓库实际状态**（记忆可能过时）；已推翻的中间结论不留在索引中；跨会话硬性要求必须进 `MEMORY.md`。

## 7. 环境注意事项（本机）

- `git push` 直连 github.com:443 会失败，需代理：`git -c http.proxy=http://192.168.10.100:20172 -c https.proxy=http://192.168.10.100:20172 push origin main`（`-c` 临时传入，不改配置）。
- 长命令/多输出命令可能被转入后台执行，**结果不可见**：将逻辑写入 `.tmp/*.mjs` 脚本落盘执行，结果写文件后再读取。
- PowerShell 内联 node 遇 UTF-8 BOM 文件会报 `Unexpected token`，须用脚本文件读写；中文提交信息用 `-F <文件>` 传递避免编码问题。
- 仓库未配置 git 身份时，用环境变量 `GIT_AUTHOR_*`/`GIT_COMMITTER_*` 指定，**不要改 git config**。
- `tsc` 优先用 `npm run typecheck`；`node node_modules/typescript/bin/tsc --noEmit` 为直连兜底。

## 8. 快速参考

```
npm run lint          # ESLint
npm run lint:css      # Stylelint
npm run typecheck     # tsc --noEmit
npm test              # Vitest
npm run test:coverage # 覆盖率（阈值 85%）
npm run check:i18n    # 三语词条校验
npm run lint:docs     # Markdown 相对链接校验
npm run format:check  # Prettier 格式校验
npm run build:data    # 生成精简索引
node scripts/update-version.js 0.13.x   # 版本戳同步
```

记住：**specs 是事实，代码是实现，CHANGELOG 是历史**。三者同步，缺一即未完成。
