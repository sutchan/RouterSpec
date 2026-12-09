# RouterSpec 已完成任务归档

> **本次更新时间戳：2026-12-09 16:42:00 +08:00**（品牌库与品牌介绍上线归档）
> 配套文档：`docs/tasks.md`（唯一任务来源，仅保留未完成/部分完成任务）。
> 归档规则：任务完成并静态自检后，从 `tasks.md` 移入本文件，保留任务 ID、完成内容、改动文件、验证方式与归档时间；本文件只增不删，保持历史可追溯。

## 重建说明（重要）

原 `docs/tasks.md` 与 `docs/tasks-done.md` 在 RouterSpec 仓库的工作区、git 索引与 git 历史中均不存在（2026-11-09 实测）。经用户确认，以 `reports/code-review-report-2026-11-08.md` 为唯一任务源重建双文档体系。下表 `BASE-*` 条目为审查报告与 `CHANGELOG.md` 中**已确认完成的历史工作基线**，属于重建时的基线归档，**并非从原有任务单迁移**（原任务单不存在）；`CR-*` 条目为本轮推进后从 `tasks.md` 迁出的完成项。

## 第一批：历史已完成基线（2026-11-09 00:20:04 +08:00 归档）

| 任务 ID | 标题                                                                 | 完成依据                                                                                                    | 验证方式                           | 归档时间                   |
| ------- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------- | -------------------------- |
| BASE-01 | React2Shell RCE（CVE-2025-55182 / CVE-2025-66478）已在依赖声明中覆盖 | 原 `package.json` 声明 `next ^15.4.9`，官方修复版本含 15.4.8                                                | Next.js 官方公告修复版本清单       | 2026-11-09 00:20:04 +08:00 |
| BASE-02 | 业务数据完整性                                                       | `public/data/routers.json` 155 条、155 个唯一 id、14 项必填字段零缺失、`product_url` 全 https               | Node 统计脚本实测                  | 2026-11-09 00:20:04 +08:00 |
| BASE-03 | 本地存储抽象与输入校验                                               | `app/lib/storage.ts` 的 `createStorage<T>` + validator + try/catch 降级                                     | 审查报告正面结论                   | 2026-11-09 00:20:04 +08:00 |
| BASE-04 | 类型与基础质量基线                                                   | `tsconfig.json` strict；`app/` 内无 `any`、无 TODO/FIXME、无 `console.log`、无空 catch                      | 审查报告全仓检索                   | 2026-11-09 00:20:04 +08:00 |
| BASE-05 | 中英语言包键规模对齐                                                 | 拆分前 `i18n/{en,zh-CN}.ts` 各约 172 个叶子键                                                               | Node 统计脚本实测                  | 2026-11-09 00:20:04 +08:00 |
| BASE-06 | v0.13.24 重构与修复                                                  | `CHANGELOG.md`：拆分设置面板、`router-card` cpu 空值保护、移除虚假 `aggregateRating`、新增 `parsePriceHigh` | CHANGELOG + 源码核对               | 2026-11-09 00:20:04 +08:00 |
| BASE-07 | 语义化 DOM id 全量复核                                               | `CHANGELOG.md`（v0.13.24）：布局/页面/区块主容器 id 全覆盖                                                  | CHANGELOG 记录                     | 2026-11-09 00:20:04 +08:00 |
| BASE-08 | 应用设置面板 7 项偏好持久化                                          | `CHANGELOG.md`（v0.13.19/0.13.20）                                                                          | CHANGELOG + `settings-context.tsx` | 2026-11-09 00:20:04 +08:00 |

## 第二批：本轮推进完成项（2026-11-09 10:04:11 +08:00 归档）

| 任务 ID  | 完成内容                                                                | 主要改动文件                                                                                                                                                               | 验证方式                                                          | 归档时间                   |
| -------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------- |
| CR-P0-01 | 依赖升级到安全版本线、恢复锁文件、CI 加 audit                           | `package.json`、`package-lock.json`、`.github/workflows/ci.yml`                                                                                                            | `npm audit --audit-level=high` 0 high；`npm ci` 依赖树可解析      | 2026-11-09 10:04:11 +08:00 |
| CR-P1-01 | 4 个 Context 改为挂载后恢复偏好，消除 hydration 不一致                  | `context/{comparison,settings,theme,translation}-context.tsx`、`hooks/use-stored-state.ts`、`layout.tsx`                                                                   | `tsc --noEmit`、`npm run lint`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P1-02 | 站点域名单一来源，移除无效 OG/favicon 与未核实地理信息                  | `lib/site.ts`、`layout.tsx`、`sitemap.ts`、`robots.ts`、`components/json-ld.tsx`、`next.config.ts`                                                                         | `tsc --noEmit`；`app/lib/site.test` 覆盖                          | 2026-11-09 10:04:11 +08:00 |
| CR-P1-03 | 生成 81 KB 精简索引，全量 222 KB 数据仅留服务端                         | `scripts/build-router-index.mjs`、`public/data/routers.index.json`、`lib/summaries.ts`、`lib/data.ts`、首页/列表/详情/对比页与各客户端组件                                 | `npm run build:data`；`tsc --noEmit`；生产构建                    | 2026-11-09 10:04:11 +08:00 |
| CR-P1-04 | 建立全量质量门禁并逐处豁免 effect 规则                                  | `.github/workflows/ci.yml`、`eslint.config.mjs`、`vitest.config.ts`、`stylelint.config.mjs`、`.prettierrc.json`、`lint-staged.config.mjs`、`.husky/pre-commit`、`tests/**` | lint / lint:css / typecheck / 25 用例 / 覆盖率 88.34% 全绿        | 2026-11-09 10:04:11 +08:00 |
| CR-P1-05 | 重新生成 `package-lock.json`，恢复可复现构建                            | `package-lock.json`、`.gitignore`                                                                                                                                          | `npm install` 成功解析 497 包；锁文件与 `package.json` 一致       | 2026-11-09 10:04:11 +08:00 |
| CR-P1-06 | 框架与 Lint 同版本线、类型与运行时对齐                                  | `package.json`（next/eslint-config-next 16.4.5、react 19.3.1、`@types/node ^24`、`engines.node >=24.15.0`）                                                                | `next build` 以 Next 16.4.5 成功启动；`tsc --noEmit`              | 2026-11-09 10:04:11 +08:00 |
| CR-P2-01 | 每页数量变化重置页码 + `clampPage` 钳制，消除空白列表                   | `routers/routers-content.tsx`、`lib/router-query.ts`                                                                                                                       | `tests/lib/router-query.test.ts` 越界用例                         | 2026-11-09 10:04:11 +08:00 |
| CR-P2-02 | 品牌参数白名单校验与同路由参数同步                                      | `routers/page.tsx`、`routers/routers-content.tsx`                                                                                                                          | `tsc --noEmit`；筛选单测                                          | 2026-11-09 10:04:11 +08:00 |
| CR-P2-03 | 默认排序设置变更即时生效                                                | `routers/routers-content.tsx`                                                                                                                                              | `tsc --noEmit`；`npm run lint`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P2-04 | 页脚 `{count}` 插值、统计数字实算、参数项数由数据派生                   | `components/footer.tsx`、`components/home/stats-section.tsx`、`i18n/*`                                                                                                     | `npm run check:i18n`；`tsc --noEmit`                              | 2026-11-09 10:04:11 +08:00 |
| CR-P2-05 | 分享链接含 `/compare?ids=`、失败 Toast、文案 i18n、README 同步          | `hooks/use-share.ts`、`components/share-button.tsx`、`context/comparison-context.tsx`、`README.md`                                                                         | `tsc --noEmit`；`npm run lint`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P2-06 | 分享 Promise 捕获、外链 `<a>` + https 白名单                            | `routers/[id]/router-detail-content.tsx`                                                                                                                                   | `tsc --noEmit`                                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P2-07 | 未知详情 id 返回真实 404                                                | `routers/[id]/page.tsx`                                                                                                                                                    | `tsc --noEmit`；生产构建静态路由生成                              | 2026-11-09 10:04:11 +08:00 |
| CR-P2-08 | 清理列表/映射渲染中的重复 DOM id                                        | `router-card.tsx`、`reviews.tsx`、`spec-table.tsx`、`toast.tsx`、`settings/controls.tsx`、`compare-content.tsx`、`mobile-filter-panel.tsx`                                 | 统计脚本（同文件重复 id 归零）；`tsc --noEmit`                    | 2026-11-09 10:04:11 +08:00 |
| CR-P2-09 | 索引字段构建期校验 + QuickView `cpu` 空值兜底                           | `scripts/build-router-index.mjs`、`quick-view-modal.tsx`、`lib/router-query.ts`                                                                                            | `npm run build:data`；`tsc --noEmit`                              | 2026-11-09 10:04:11 +08:00 |
| CR-P2-10 | 对比状态函数式更新、真实返回值、分享链接并入选中项                      | `context/comparison-context.tsx`、`hooks/use-stored-state.ts`                                                                                                              | `tsc --noEmit`；`npm run lint`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P2-11 | README/徽章版本同步；页脚 `V{semver} · build {yymmddhhmm}`              | `README.md`、`README_EN.md`、`lib/version.ts`、`components/footer.tsx`、`next.config.ts`                                                                                   | `tests/lib/version.test.ts` 格式正则断言                          | 2026-11-09 10:04:11 +08:00 |
| CR-P2-12 | 三语 i18n（简中→繁中→英文）、SSR lang、浏览器语言探测、回退链与枚举校验 | `i18n/config.ts`、`i18n/{zh,zh-Hant,en}/part-*.ts`、`translations.ts`、`translation-context.tsx`、`layout.tsx`、`settings-dialog.tsx`、`manifest.json`                     | `npm run check:i18n` 各 179 词条；`tests/lib/i18n-config.test.ts` | 2026-11-09 10:04:11 +08:00 |
| CR-P2-13 | 全部代码文件 ≤200 行                                                    | `globals.css`(191)、`app/styles/utilities.css`(140)、三语语言包按命名空间拆分（≤180）                                                                                      | 行数统计脚本：超 200 行文件 0 个；`npm run lint:css`              | 2026-11-09 10:04:11 +08:00 |
| CR-P2-14 | 关键逻辑中文注释、头注释路径校正、品牌映射提至模块级                    | `lib/constants.ts`、`lib/utils.ts`、`lib/parse-price.ts`、`hooks/use-click-outside.ts`、`lib/brand-config.ts`、`router-card.tsx`                                           | `npm run lint`；`tsc --noEmit`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P2-16 | 删除未使用的远程图片白名单与 `transpilePackages`                        | `next.config.ts`                                                                                                                                                           | `next build` 正常读取配置                                         | 2026-11-09 10:04:11 +08:00 |
| CR-P3-01 | 品牌配色/渐变/主图收敛为单一配置                                        | `lib/brand-config.ts`、`lib/router-images.ts`、`page.tsx`、`router-card.tsx`                                                                                               | `tsc --noEmit`；`npm run lint`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P3-02 | 三处导航统一由 `NAV_LINKS` / `NAV_ICONS` 派生                           | `components/nav-links.tsx`、`mobile-menu.tsx`、`mobile-nav.tsx`                                                                                                            | `tsc --noEmit`；`npm run lint`                                    | 2026-11-09 10:04:11 +08:00 |
| CR-P3-03 | 清理死代码与死导出                                                      | `lib/data.ts`、`lib/summaries.ts`、`lib/constants.ts`、`error-boundary.tsx`、`components/ui/{tooltip,separator}.tsx`                                                       | 全仓引用检索；`tsc --noEmit`                                      | 2026-11-09 10:04:11 +08:00 |
| CR-P3-05 | 规范与实现同步、数据型数字实算、占位链接回填                            | `docs/project.md`、`docs/coverage-analysis.md`、`docs/specs/*`、`README.md`、`README_EN.md`、`CHANGELOG.md`                                                                | `npm run check:i18n`；人工核对 155 款数字                         | 2026-11-09 10:04:11 +08:00 |
| CR-P3-06 | sitemap 使用数据派生更新时间；删除未核实组织/地理元数据                 | `sitemap.ts`、`layout.tsx`、`json-ld.tsx`                                                                                                                                  | `tsc --noEmit`；生产构建                                          | 2026-11-09 10:04:11 +08:00 |
| CR-P3-08 | 移除 `motion` 与两个未用 Radix 依赖，动画改 CSS 过渡                    | `package.json`、`components/share-button.tsx`、`next.config.ts`                                                                                                            | `npm install` 成功；`npm run lint`                                | 2026-11-09 10:04:11 +08:00 |

## 第三批：原遗留任务归档（2026-11-29 20:35:30 +08:00）

> 本批为 2026-11-09 重建时保留的 4 项「部分完成」任务，现已全部收口；其中 `P2-17` 的受阻子项因 `.workbuddy → .codebuddy` 符号链接已存在、记忆目录实际只有一份，不再需要用户决策。

| 任务 ID | 标题                              | 原优先级/状态               | 完成内容                                                                                                                                                                                 | 主要改动文件                                                                                                                                                            | 验证方式                                                                                            | 归档时间                   |
| ------- | --------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------- |
| P2-15   | 错误处理与边界收口（= OPT-07）    | P2 / 部分完成               | 存储写入失败统一派发 `routerspec:storage-error`，`ToastProvider` 监听后用三语 `error.storage` 提示；同时清理未触发的 Toast 定时器；评论模块与 4 个 Context 行为一致                      | `app/lib/storage.ts`、`app/hooks/use-stored-state.ts`、`app/context/toast-context.tsx`、`tests/hooks/use-stored-state.test.tsx`、`tests/context/toast-context.test.tsx` | 2 个新增用例 + `npm run test:coverage` 全绿                                                         | 2026-11-29 20:35:30 +08:00 |
| P2-17   | 仓库目录与产物规范（= VERIFY-06） | P2 / 部分完成（含受阻子项） | `.gitignore` 产物兜底、根目录临时文件清理、MIT LICENSE 与徽章链接均保留；`.workbuddy` 是指向 `.codebuddy` 的符号链接，物理目录只有一份，合并诉求已满足；保留 `RouterSpec.code-workspace` | `.gitignore`、`LICENSE`、`.workbuddy`（符号链接）                                                                                                                       | `ls -ld .codebuddy .workbuddy` 显示 `lrwxrwxrwx .workbuddy -> .codebuddy`；`npm run lint:docs` 通过 | 2026-11-29 20:35:30 +08:00 |
| P3-04   | 重复代码收敛（第二批，= OPT-09）  | P3 / 部分完成               | 规格表 16 行配置抽为 `getSpecRows`，桌面表格与移动卡片共用；对比页空态/有数据态共用 `CompareBreadcrumb`；`compare-content.tsx` 与 `spec-table.tsx` 均降至 200 行以内                     | `app/components/spec-rows.tsx`、`app/components/spec-table.tsx`、`app/compare/compare-breadcrumb.tsx`、`app/compare/compare-content.tsx`                                | `tests/components/spec-rows.test.tsx`、`tests/components/compare-breadcrumb.test.tsx`；行数统计     | 2026-11-29 20:35:30 +08:00 |
| P3-07   | 细节健壮性（第二批，= OPT-12）    | P3 / 部分完成               | 排序下拉收敛为单一 `onSortChange` 回调，移除两个无调用方的可选回调；价格解析优先识别货币金额并补全省略符号的区间，避免型号数字误判                                                       | `app/components/sort-dropdown.tsx`、`app/lib/parse-price.ts`、`tests/lib/parse-price.test.ts`                                                                           | 价格边界用例（含 `¥300-500`、`AX6000` 型号串）与全量 45 用例通过                                    | 2026-11-29 20:35:30 +08:00 |

## 第四批：2026-11-25 新增任务归档（2026-11-29 20:35:30 +08:00）

> 原计划责任人均为角色占位（文档维护者 / 前端负责人 / 运维负责人，未指派具体姓名）；下表保留原优先级与计划完成时间，并附实际完成证据。`VERIFY-01` / `VERIFY-02` 需外部确认，仍留在 `tasks.md`。

### A. 文档完善（DOC-01 ~ DOC-06，全部完成）

| ID     | 任务（原文）                                                    | 原优先级 / 计划 | 完成内容                                                                                      | 验证方式                                                  | 归档时间                   |
| ------ | --------------------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------- |
| DOC-01 | 将 README 的「50+ 项参数」修正为「16 行核心规格」并链接文档中心 | P2 / 2026-12-02 | 双语 README 改为「16 行核心规格」，新增 `docs/README.md` 链接                                 | `grep` 双语 README；`npm run lint:docs`                   | 2026-11-29 20:35:30 +08:00 |
| DOC-02 | README 的 i18n 词条数改为以校验脚本输出为准                     | P3 / 2026-12-02 | README 不再硬编码词条数，统一表述为「以 `npm run check:i18n` 输出为准」                       | `npm run check:i18n` 输出 198 词三语一致                  | 2026-11-29 20:35:30 +08:00 |
| DOC-03 | 补 `CONTRIBUTING.md`                                            | P3 / 2026-12-09 | 新增分支命名、Conventional Commits、提交前门禁、PR 清单                                       | 文件存在且与 CI 门禁一致                                  | 2026-11-29 20:35:30 +08:00 |
| DOC-04 | 补 `docs/DEPLOYMENT_RUNBOOK.md`                                 | P2 / 2026-12-09 | 新增环境变量口径、standalone/容器部署、上线验证 curl 清单、回滚步骤与 2026-11-29 本地演练记录 | `npm run lint:docs` 99 条链接全通过；§5.1 实测记录        | 2026-11-29 20:35:30 +08:00 |
| DOC-05 | 校验 `docs/**/*.md` 相对链接并纳入 CI                           | P3 / 2026-12-16 | 新增 `scripts/check-doc-links.mjs` 与 `npm run lint:docs`，CI 增加对应步骤                    | `npm run lint:docs` 通过（1 处失效链接已由 DOC-04 补齐）  | 2026-11-29 20:35:30 +08:00 |
| DOC-06 | 同步 `docs/project.md` 与文档中心术语表                         | P3 / 2026-12-09 | 文档中心术语表与 `project.md` 统一为 `data/routers.json` / 16 行规格 / 动态词条数口径         | 全仓检索：活跃文档无 179/198 矛盾（历史冻结快照保留原文） | 2026-11-29 20:35:30 +08:00 |

### B. 待验证技术细节（VERIFY-03 ~ VERIFY-06 完成，VERIFY-01/02 见 `tasks.md`）

| ID        | 任务（原文）                                               | 原优先级 / 计划 | 完成内容                                                                                                                  | 验证方式                                                                        | 归档时间                   |
| --------- | ---------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------- |
| VERIFY-03 | standalone 产物中 `public/` 与 `.next/static` 是否完整复制 | P1 / 2026-12-02 | 按全新临时输出目录构建并复制静态资源，启动 `server.js` 冒烟；首页与索引 200、全量数据端点 404、安全头与 hreflang 输出正确 | `docs/DEPLOYMENT_RUNBOOK.md` §5.1 实测记录                                      | 2026-11-29 20:35:30 +08:00 |
| VERIFY-04 | Node 版本三处不一致，选定唯一 LTS                          | P1 / 2026-11-27 | 统一为 Node `22.23.5`：`package.json engines`、`.nvmdrc`、CI `node-version`、`Dockerfile` 基础镜像四处一致                | 四处取值实读一致；本机 Node 22.23.5 构建通过（终态复验，原 26.13.0 表述已更正） | 2026-11-29 20:35:30 +08:00 |
| VERIFY-05 | 三语词条数实测 198，确认全仓表述统一                       | P2 / 2026-12-02 | `check-i18n` 输出 198 词三语键集合一致，README 改为动态口径，文档中心术语表统一                                           | `npm run check:i18n`                                                            | 2026-11-29 20:35:30 +08:00 |
| VERIFY-06 | `.codebuddy/` 与 `.workbuddy/` 合并策略                    | P2 / 待定       | 符号链接已存在、无重复物理目录，风险解除；无需再执行删除/重建                                                             | `ls -ld` 实查（见 P2-17）                                                       | 2026-11-29 20:35:30 +08:00 |

### C. 优化项（OPT-01 ~ OPT-14，全部完成）

| ID     | 任务（原文）                                           | 原优先级 / 计划 | 完成内容                                                                                                                                                                     | 验证方式                                                                     | 归档时间                   |
| ------ | ------------------------------------------------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------- |
| OPT-01 | 补齐 `error.tsx` / `global-error.tsx` 并修复跨路由残留 | P1 / 2026-12-02 | 新增路由级与全局错误页；`ErrorBoundary` 以 `pathname` 为 key 重挂载，错误态不再残留                                                                                          | `tests/components/error-boundary.test.tsx`；生产构建                         | 2026-11-29 20:35:30 +08:00 |
| OPT-02 | 统一 Node 版本规范（与 VERIFY-04 联动）                | P1 / 2026-11-27 | 同 VERIFY-04，四处版本统一，Dockerfile 使用 `node:22.23.5-alpine`                                                                                                            | 同 VERIFY-04                                                                 | 2026-11-29 20:35:30 +08:00 |
| OPT-03 | 将 `routers.json` 移出 `public/`                       | P2 / 2026-12-09 | git 重命名至 `data/routers.json`，服务端 import 与索引生成脚本同步；API 文档/openapi 移除该公开端点，原型改为从仓库根静态服务读取                                            | `npm run build:data` + `git diff --exit-code`；standalone 冒烟该端点返回 404 | 2026-11-29 20:35:30 +08:00 |
| OPT-04 | 三语 `hreflang` / `alternates.languages`               | P2 / 2026-12-09 | `site.ts` 提供 `localizedAlternates`/`localizedUrl`，layout 与详情 `generateMetadata` 注入 zh/zh-Hant/en/x-default；`openGraph.locale` 改为 `zh_CN`，`?lang=` 与本地偏好联动 | `tests/lib/site.test.ts`；本地独立产物 HTML 输出四个 alternate 链接          | 2026-11-29 20:35:30 +08:00 |
| OPT-05 | 扩展测试口径（组件/Context/Hook）                      | P2 / 2026-12-16 | 新增 11 个测试文件覆盖 lib/数据派生/Hook/Context/组件；`coverage.include` 扩至 16 个模块，阈值升至 85%                                                                       | 16 套件 / 45 用例通过；语句 91.77% / 分支 88.72% / 函数 94.66% / 行 94.94%   | 2026-11-29 20:35:30 +08:00 |
| OPT-06 | 配置 CSP 与安全响应头（先 Report-Only）                | P2 / 2026-12-16 | `next.config.ts` 增加 CSP Report-Only、nosniff、X-Frame-Options、Referrer-Policy、Permissions-Policy、HSTS                                                                   | 本地独立产物响应头实查全部存在                                               | 2026-11-29 20:35:30 +08:00 |
| OPT-07 | 存储写入失败统一 Toast                                 | P2 / 2026-12-09 | 同 P2-15，通过 `CustomEvent` + `ToastProvider` 统一提示                                                                                                                      | 同 P2-15                                                                     | 2026-11-29 20:35:30 +08:00 |
| OPT-08 | 提供多阶段 Dockerfile 部署方案                         | P2 / 2026-12-16 | 新增 `Dockerfile`（deps/builder/runner 三阶段、非 root 用户）与 `.dockerignore`，部署文档与 Runbook 同步                                                                     | `docs/02-deployment.md` §4.2、`docs/DEPLOYMENT_RUNBOOK.md` §2                | 2026-11-29 20:35:30 +08:00 |
| OPT-09 | 规格表双份行定义收敛                                   | P3 / 2026-12-23 | 同 P3-04 的 `getSpecRows` 单一配置，字段改动点 2 → 1                                                                                                                         | 同 P3-04                                                                     | 2026-11-29 20:35:30 +08:00 |
| OPT-10 | 移除 `APP_VERSION` 重复常量、修复版本注释漂移          | P3 / 2026-12-23 | 删除 `constants.APP_VERSION`，`version.ts` 直接以 `package.json` 为权威源；改动文件头注释统一到 v0.13.25                                                                     | 无 `APP_VERSION` 残留；`tests/lib/version.test.ts` 通过                      | 2026-11-29 20:35:30 +08:00 |
| OPT-11 | WiFi 标准选项改为数据驱动                              | P3 / 2026-12-23 | `summaries.ts` 从精简索引实算 `wifiStandards`，桌面/移动筛选均改用它；保留常见标准排序与「无」兜底                                                                           | `tests/lib/summaries.test.ts`；`npx tsc --noEmit`                            | 2026-11-29 20:35:30 +08:00 |
| OPT-12 | 价格解析正则增强                                       | P3 / 2026-12-23 | 同 P3-07，显式识别货币与区间，补边界用例                                                                                                                                     | 同 P3-07                                                                     | 2026-11-29 20:35:30 +08:00 |
| OPT-13 | `RouterCard` 组件级 memo 与回调稳定化                  | P3 / 2026-12-23 | `RouterCard` 用 `memo` 包裹，事件处理用 `useCallback`；`ComparisonContext.isInComparison` 改为 `Set.has` O(1) 查询                                                           | `npx tsc --noEmit`、全量 45 用例通过                                         | 2026-11-29 20:35:30 +08:00 |
| OPT-14 | CI 增加 `format:check` 与文档链接检查                  | P3 / 2026-12-23 | CI 新增 `npm run lint:docs` 与 `npm run format:check` 两步                                                                                                                   | `npm run lint:docs`、`npm run format:check` 均通过                           | 2026-11-29 20:35:30 +08:00 |

## 统计

| 批次                          | 条目数 |
| ----------------------------- | ------ |
| 历史已完成基线                | 8      |
| 2026-11-09 完成并归档         | 28     |
| 2026-11-29 原遗留完成并归档   | 4      |
| 2026-11-29 新增任务完成并归档 | 24     |
| 2026-11-30 页面优化完成并归档 | 6      |
| **归档条目合计**              | **70** |
| 其中同源编号重复（4 组）      | 4      |
| **按唯一事项计**              | **66** |

> 64 项任务中 62 项已完成归档；仅 `VERIFY-01`（Actions 首跑）与 `VERIFY-02`（生产域名注入）因需外部推送/生产权限保留在 [`tasks.md`](./tasks.md)，状态为受阻。两组历史统计口径保持不变：本文件只增不删；冻结快照（`CHANGELOG.md`、`docs/code-review-*.md`、`reports/`）中的旧表述属历史记录，不予改写。

## 第五批：终态校准记录（2026-11-29 20:49:13 +08:00）

> 本批不新增任务条目，仅归档终态校准与口径更正；既有归档行保持原样，确属记录偏差的以本批说明为准。

| 校准项    | 终态结论                                                                                                                | 验证方式                       |
| --------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Node 版本 | 本机实测 `v22.23.5`，与 `package.json engines`、`.nvmdrc`、CI 与 Dockerfile 基线一致；VERIFY-04 原「26.13.0」表述已更正 | `node --version`、四处配置实读 |
| 文档链接  | `npm run lint:docs` 复验 104 条相对链接全部有效（37 个 Markdown 文件）；原 99 条为归档时点数量                          | 脚本输出                       |
| 格式门禁  | 修复 `docs/02-deployment.md`、`docs/tasks.md`、`docs/tasks-done.md`、`tsconfig.json` 后 `npm run format:check` 通过     | Prettier 输出                  |
| 任务状态  | 58 项中 56 项归档、2 项外部受阻；`VERIFY-01` / `VERIFY-02` 未获得新授权，继续留在 `tasks.md`                            | 双文档逐项核对                 |
| 版本同步  | 最小版本升至 v0.13.26；运行时代码未变更，仅文档/配置/版本元数据                                                         | `package.json` 与锁文件实读    |

## 第六批：v0.13.28 文档同步记录（2026-11-29 22:15:17 +08:00）

> 本批归档用户直接委托的文档全面校准工作；不新增未完成任务，任务状态仍以 `tasks.md` 唯一来源为准。

| 归档项       | 结论                                                                                                 | 验证方式                                 |
| ------------ | ---------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 文档事实校准 | 01~07 / 根 README / 贡献指南 / 部署 runbook / specs / 原型版本戳统一至 v0.13.28；冻结快照未改写      | 全文 grep + `npm run lint:docs`          |
| 版本与锁文件 | `package.json` 与锁文件根版本为 v0.13.28；593 个依赖按 `resolved` 恢复、6 个捆绑依赖按历史锁文件恢复 | Node 校验脚本 + `git diff`               |
| 门禁复验     | 格式 / 链接 / i18n / Lint / 类型 / 数据一致性 / 覆盖率 / 构建 / 离线审计全通过；98 条文档链接有效    | 本轮工具输出，详见 `tasks.md` 验证结果表 |

## 第九批：产品图主导的列表卡片（2026-12-06 22:15:26 +08:00）

> 本批归档用户直接委托的列表 UI/UX 优化；与闪存字段调整合并为 v0.13.31，不新增未完成任务。

| 任务 ID    | 完成内容                                                                                                                | 主要改动文件                                                                                                                               | 验证方式                                                        |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| UI-07      | 列表卡片改为产品图主导：桌面三列 5:4 白底图台、品牌/标准角标、规格面板下沉；紧凑密度四列 16:9；关闭机型图时仍显示占位图 | `router-card-media.tsx`（新增）、`router-card.tsx`、`router-grid.tsx`、`router-card.css`（新增）、`utilities.css`、`router-card-specs.tsx` | CDP 1440/390/紧凑实测无溢出；lint/typecheck/lint:css/test/build |
| SPEC-UI-01 | 补齐图片主导卡片的规范场景，CHANGELOG 与任务双文档同步至 v0.13.31                                                       | `docs/specs/router-list/spec.md`、`CHANGELOG.md`、`docs/project.md`、`docs/tasks.md`                                                       | 规范三同步；`lint:docs` / `format:check`                        |

## 第十批：全量文档校准（2026-12-07 09:20:04 +08:00）

> 本批归档用户直接委托的全量文档审计；不新增未完成任务。冻结审查报告与历史归档按原样保留。

| 任务 ID     | 完成内容                                                                                                            | 主要改动文件                                                      | 验证方式                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------- |
| DOC-AUDIT   | 校准 README、01~07、部署/API/FAQ/覆盖率/机型图/项目约定/任务台账与 OpenAPI 的版本、依赖、目录与示例事实             | `README*.md`、`docs/*.md`、`docs/openapi.yaml`、`CONTRIBUTING.md` | `lint:docs` / `format:check` / `check:i18n` |
| SPEC-AUDIT  | 修正 19 份功能规范中与实现不符的排序、下拉搜索/高亮、机型图默认值、评价、错误边界、常量、主题、i18n、SEO 与导航场景 | `docs/specs/**/spec.md`、`docs/coverage-analysis.md`              | 逐条对照 `app/` 代码 + `lint:docs`          |
| PROTO-AUDIT | 同步原型规范版本、卡片 5:4/紧凑 16:9、三语设置入口、Toast/骨架屏/回到顶部为原型专属，废弃手工取图清单               | `prototype/*.md`、`prototype/*.html`、`docs/project.md`           | 逐条对照 `app/` 代码 + `format:check`       |

## 第八批：代码审查与 v0.13.29 收口（2026-12-02 14:30:00 +08:00）

> 本批归档用户直接委托的全仓审查、规范对齐、文件拆分、门禁复验与版本 bump；剩余线上部署/CI 首跑仍由 `tasks.md` 的受阻项跟踪。

| 任务 ID   | 完成内容                                                                                      | 主要改动文件                                                                                                                                   | 验证方式                                               |
| --------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| REV-01    | 修复生产域名硬错误：canonical/hreflang/sitemap/OG/分享统一为 `router.appti.cn`                | `site.ts`、`next.config.ts`、`tests/lib/site.test.ts`、README/部署/API 文档                                                                    | 本地 standalone 冒烟核对 canonical / og:url            |
| REV-02    | 修复评价 hydration 不一致、跨 key 回写、重复 key 与无限增长；限制单机型 50 条、字段长度复核   | `reviews.tsx`、`hooks/use-stored-state.ts`、`storage.ts`、`router-detail-content.tsx`                                                          | typecheck、lint、48 项单测                             |
| REV-03    | 修复筛选空结果计数、稳定排序、对比失效 id 占位、移动菜单隐藏焦点、卡片按钮嵌套                | `routers-content.tsx`、`router-query.ts`、`comparison-context.tsx`、`mobile-menu.tsx`、`router-card.tsx`                                       | 新增排序稳定性用例；桌面/移动冒烟                      |
| REV-04    | 详情页改构建期 SSG（155 页），未知 id 404；Product JSON-LD 与官方图元数据回到服务端           | `routers/[id]/page.tsx`、`router-detail-content.tsx`、`json-ld.tsx`                                                                            | `npm run build` 输出 164 个静态页                      |
| REV-05    | 补齐三语无障碍词条与语义化 ID，修正表格 `scope` / 分享失败提示 / 预览图预加载                 | i18n 三语 `part-b.ts`、`header/mobile-menu/nav-links/page-breadcrumb/search-filters/sort-controls/toast/spec-table/compare-*`、`skip-link.tsx` | `check:i18n` 210 词条一致；HTML 冒烟核对 ID            |
| REV-06    | 拆分超 200 行源码：`router-card` 214→192 行 + `router-card-specs` 63 行；机型图映射 277→84 行 | `router-card.tsx`、新增 `router-card-specs.tsx`、`router-image-map.ts`                                                                         | 全仓行数扫描无 >200 行源码文件                         |
| REV-07    | 依赖审计归零：升级 Tailwind 4.3.5，移除 `tar` / `cross-spawn` / `minimatch` 高危链路          | `package.json`、`package-lock.json`                                                                                                            | `npm audit --audit-level=high` 0 vulnerabilities       |
| REV-08    | 文档与版本同步：CHANGELOG、域名、`?brand=` API、SSG、机型图、任务双文档；版本升至 v0.13.29    | `CHANGELOG.md`、`docs/*`、`README*`、`prototype/*`、`package.json`                                                                             | `format:check`、`lint:docs`、`check:i18n`              |
| VERIFY-02 | 生产域名与 canonical / OG / sitemap / 分享链接实际值复验；确认 Blob 机型图与 CSP 已上线       | `docs/router-images.md`、`docs/tasks.md`                                                                                                       | 线上 v0.13.29；canonical appti、详情 Blob 图、CSP 强制 |

## 第七批：页面宽度与全站 UI 优化（2026-11-30 16:20:00 +08:00）

| 任务 ID | 完成内容                                                                                                            | 主要改动文件                                                               | 验证方式                                                 | 归档时间                   |
| ------- | ------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------- |
| UI-01   | 全站内容宽度收敛到 `--content-max-width`（1280px / 内宽 1216px），修复 Hero 896px、对比空态 672px、404 576px 窄容器 | `app/styles/utilities.css`、`hero-section`、`popular-routers`、`not-found` | CDP 实测五页主内容均为 1216px；无横向滚动                | 2026-11-30 16:20:00 +08:00 |
| UI-02   | 新增共享 `PageBreadcrumb`，五页面包屑结构与间距统一；使用说明 / 免责声明移除返回箭头                                | `app/components/page-breadcrumb.tsx`、列表/详情/对比/使用说明/免责声明页   | `tsc --noEmit`、45 项单测、桌面/移动截图                 | 2026-11-30 16:20:00 +08:00 |
| UI-03   | 修复移动端排序被折叠筛选面板裁切且折叠态残留空白卡片；筛选/排序并排常驻，面板独立展开                               | `search-filters.tsx`、`sort-controls.tsx`                                  | 390px 视口实测排序可见、面板 112px 正常展开、无横向滚动  | 2026-11-30 16:20:00 +08:00 |
| UI-04   | 移除详情页重复「用户评价」标题；评价表单移动端堆叠；免责声明正文限宽增行高；暗色次要文字对比度提升                  | `reviews.tsx`、`disclaimer-content.tsx`、Hero/特色/品牌/列表/页脚          | 截图核对 + `npm run lint` / `lint:css` / `check:i18n`    | 2026-11-30 16:20:00 +08:00 |
| UI-05   | 首页「品牌一览」改为品牌色卡网格：移除重复占位图，突出中英文品牌名与机型数量，新增品牌数量眉标与胶囊入口            | `brand-showcase-section.tsx`、`page.tsx`、三语 `part-a.ts`                 | CDP 桌面 1291 / 移动 390 截图；无横向滚动；i18n 200 词条 | 2026-11-30 17:05:00 +08:00 |
| UI-06   | 列表卡片改为数据优先：去 4:3 占位图，补速率/价格，对比与预览常驻，详情入口常显；桌面 4 列；修复空态浅色模式配色     | `router-card.tsx`、`router-grid.tsx`                                       | CDP 1275 四列 / 390 单列截图；typecheck、lint、45 项单测 | 2026-11-30 17:30:00 +08:00 |

## 第十一批：GitHub 仓库 SEO/GEO（2026-12-07 23:57:32 +08:00）

> 本批归档用户直接委托的仓库页面 SEO/GEO 方案：README、社区健康文件、Release 模板、Wiki 源文件、社交预览、站点 OG/llms.txt 与仓库元数据。

| 任务 ID | 完成内容                                                                                           | 主要改动文件                                                                                        | 验证方式                                              |
| ------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| SEO-01  | 重写中英文 README：定位、数据概览、功能、截图、安装、数据更新、结构、技术栈、6 条 FAQ、AI 引用事实 | `README.md`、`README_EN.md`、`docs/assets/screenshot-home.png`                                      | 相对链接、锚点、版本口径人工复核；`lint:docs`         |
| SEO-02  | 新增社区健康与引用文件                                                                             | `CODE_OF_CONDUCT.md`、`SECURITY.md`、`CITATION.cff`                                                 | YAML 结构、支持版本与私密报告入口人工复核             |
| SEO-03  | 建立 Release 分类与模板                                                                            | `.github/release.yml`、`docs/release-template.md`                                                   | YAML 结构、自动分类标签与模板字段人工复核             |
| SEO-04  | 生成仓库社交预览与站点 OG 图，补 Open Graph / Twitter Card / llms.txt alternate                    | `docs/assets/github-social-preview.png`、`public/og-image.png`、`public/llms.txt`、`app/layout.tsx` | 1280×640 / 453 KB；typecheck、lint、build             |
| SEO-05  | 更新仓库 About、homepage、Topics，请求开启 Wiki，并将方案与验收写入文档                            | `docs/github-seo.md`、`docs/wiki/*`、`docs/README.md`、`docs/tasks.md`                              | GitHub API 元数据快照、Wiki GraphQL 状态、`lint:docs` |
| SEO-06  | 同步 CHANGELOG、文档集版本与任务双文档                                                             | `CHANGELOG.md`、`docs/README.md`、`docs/tasks*.md`                                                  | `format:check`、`lint:docs`、`check:i18n`             |

## 第十二批：列表卡片主图铺满修复（2026-12-09 15:40:00 +08:00）

| 任务 ID | 完成内容                                                                                                                             | 主要改动文件                                                                                                                                          | 验证方式                                                                        | 归档时间                   |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------------------------- |
| UI-08   | 修复产品主图未铺满卡片图台：移除图片内边距与径向渐变/网格，图台改全幅白底，图片 `h-full w-full object-contain`；紧凑密度同步去内边距 | `app/components/router-card-media.tsx`、`app/styles/router-card.css`、`tests/components/router-card-media.test.tsx`、`prototype/component-library.md` | `typecheck`、`lint`、`test`、`build`、`format:check`、`lint:docs`、`check:i18n` | 2026-12-09 15:40:00 +08:00 |

## 第十三批：`/usage` 完整使用说明（2026-12-09 16:10:00 +08:00）

| 任务 ID | 完成内容                                                                                                                                                                                        | 主要改动文件                                                                                                                                                                                                                                                                     | 验证方式                                                                                        | 归档时间                   |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------- |
| DOC-09  | `/usage` 从 4 个卡片扩展为完整指南：三步上手、查询筛选排序、详情与 16 行规格、对比分享、7 项设置、数据隐私、移动端无障碍与 6 条 FAQ；拆分组件并补语义 ID、三语词条、canonical/OG 与 FAQ JSON-LD | `app/usage/page.tsx`、`app/usage/usage-content.tsx`、`app/usage/usage-sections.tsx`、`app/usage/usage-guide-data.ts`、`app/lib/i18n/{zh,zh-Hant,en}/part-b.ts`、`tests/components/usage-sections.test.tsx`、`docs/05-user-guide.md`、`docs/releases/v0.13.36.md`、`CHANGELOG.md` | `typecheck`、`lint`、`test`、`build`、`format:check`、`lint:docs`、`check:i18n`；桌面与窄屏截图 | 2026-12-09 16:10:00 +08:00 |

## 第十四批：品牌库与品牌介绍（2026-12-09 16:42:00 +08:00）

| 任务 ID  | 完成内容                                                                                                                                                                                                                                           | 主要改动文件                                                                                                                                                                                                                                                                                                                                                           | 验证方式                                                                                                                                                  | 归档时间                   |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| BRAND-01 | 新增 `/brands` 品牌库：20 个品牌档案（15 个已有在库机型 + 5 个持续收录），含中文名、英文名、成立年份、总部/起源与三语介绍；在库品牌直达 `/routers?brand=`，待收录品牌提供官网入口；补导航/页脚/首页入口、canonical/OG/ItemList JSON-LD、测试与文档 | `app/brands/page.tsx`、`app/brands/brands-content.tsx`、`app/brands/brand-card.tsx`、`app/lib/brand-profiles*.ts`、`app/lib/brand-profile-types.ts`、`app/lib/i18n/{zh,zh-Hant,en}/part-a.ts`、`part-b.ts`、`app/components/{nav-links,mobile-nav,footer}.tsx`、`app/components/home/brand-showcase-section.tsx`、`app/sitemap.ts`、`tests/lib/brand-profiles.test.ts` | `typecheck`、`lint`、`test`（19 文件 / 53 用例）、`build`（165 页）、`format:check`、`lint:docs`、`check:i18n`（299 词条）；桌面 1440px 与窄屏 500px 截图 | 2026-12-09 16:42:00 +08:00 |
