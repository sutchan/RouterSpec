# RouterSpec 全维度审查报告（2026-12-16）

> 审查对象：`E:\Github\RouterSpec`，基线提交 `41e4ca6`，版本 `0.13.56`
> 审查范围：代码质量与规范、安全与鲁棒性、数据与 SEO/GEO、文档与 CI/仓库结构
> 处理方式：可确认问题当场修复并跑门禁；需要取舍或外部验证的项仅记录，未擅改
> 说明：本文件为冻结快照，后续结论写入新的审查文档，不回写本文

## 1. 门禁基线（审查前）

| 门禁                        | 结果                                                       |
| --------------------------- | ---------------------------------------------------------- |
| `format:check` / `lint`     | 通过                                                       |
| `lint:css` / `typecheck`    | 通过                                                       |
| `check:i18n`                | zh / zh-Hant / en 各 465 词条，键集合一致                  |
| `lint:docs`                 | 173 条相对链接 / 76 个 Markdown 有效                       |
| `test:coverage`             | 31 套件 / 123 用例通过；语句 91.50%、分支 91.04%           |
| `build:data` / `build`      | 230 条索引一致；298 个静态页生成成功                       |
| 生产冒烟（router.appti.cn） | 200；CSP / HSTS / XFO / nosniff / Referrer / Permissions 齐备；sitemap 294 条（10 + 54 品牌 + 230 机型） |

数据体检：`data/routers.json` 230 条、id 无重复、核心字段零缺失、年份覆盖 2015–2026。

## 2. 已修复项

| 编号   | 问题                                                                                                                           | 影响                                                                                     | 修复                                                                                                     |
| ------ | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| REV-01 | 存在两份 vitest 配置，实际生效的是 `vitest.config.ts`，`vitest.config.mts` 已成死文件且其覆盖率清单缺少互动模块                | 双份配置静默漂移：改错文件不生效，覆盖率口径与真实检测范围不一致                         | 删除 `vitest.config.mts`，配置单一来源                                                    |
| REV-02 | `coverage.include` 统计的是纯 re-export 桶 `app/lib/engagement/state.ts`（恒 0%），真正含逻辑的 `likes-state`/`reviews-state`/`summary` 未被统计 | 互动核心逻辑无覆盖率约束，回归风险不可见                                                 | 改为统计三个真实模块，语句覆盖率 91.50%→92.63%、行 95.01%，门禁仍 ≥85%                    |
| REV-03 | 互动 API 先限流、后校验机型是否存在，`routerId` 来自 URL 且直接进限流键                                                        | 伪造任意 id 即可持续生成限流桶（仅靠 5000 上限兜底），并可绕过按机型维度的额度分配       | 三个路由改为先 `assertRouter(id)` 再 `enforceRateLimit`，未知机型直接 404 且不占桶         |
| REV-04 | Blob 主机名在 CSP `img-src` 与 `images.remotePatterns` 两处硬编码                                                              | 换 Blob 仓库时漏改一处，图片会被 CSP 拦截或被 next/image 拒绝渲染                         | 抽 `BLOB_IMAGE_HOST` 单一来源，支持 `NEXT_PUBLIC_BLOB_HOST` 覆盖                           |
| REV-05 | CI 缺最小权限、并发控制与超时；`checkout@v4` / `setup-node@v4` 仍在用已弃用的 Node20 运行时                                     | 权限过宽、重复推送排队浪费额度、单个卡死步骤可耗尽运行时长                               | 补 `permissions: contents: read`、`concurrency`（PR 自动取消旧运行）、`timeout-minutes: 25`，Actions 升 v5 |

## 3. 建议项（需决策或外部验证，本次未改）

| 编号   | 观察                                                                                                                | 建议                                                                                       |
| ------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| REV-06 | CSP 的 `script-src` 含 `'unsafe-inline'`，源自首屏主题/语言 BOOTSTRAP_SCRIPT 内联脚本                               | 若要收紧需引入 middleware + nonce，会让静态页退化为动态渲染；建议保留现状并在此登记取舍    |
| REV-07 | `ROUTER_ENGAGEMENT_ACCESS` 默认 `public`，评论内容靠 namespace hash 隐蔽而非鉴权                                    | 若在意 UGC 可读性，评估切 `private` 并验证 `@vercel/blob` 私有读取链路                     |
| REV-08 | 限流是进程内滑动窗口，Vercel 多实例/冷启动下非强一致                                                                | 现注释已声明；如需强边界，接入外部 KV（Upstash 等），并按成本决策                          |
| REV-09 | namespace 密钥缺省回退到 `BLOB_READ_WRITE_TOKEN`，token 轮换会改变路径，既有互动数据读不到                           | 在 `DEPLOYMENT_RUNBOOK` 补 token 轮换与数据迁移步骤                                        |
| REV-10 | 本机 `npm audit` 因 npmmirror 未实现 advisory 接口失败，依赖漏洞只能靠 CI 兜底                                      | 保留 CI 的 `npm audit --audit-level=high` + Dependabot 每周分组更新                         |
| REV-11 | SSR 固定简体中文、语言切换在客户端，故不输出 hreflang（`app/lib/seo.ts` 已说明）                                    | 属既定取舍；若要争取 en / zh-Hant 自然流量，需改造为 `/[locale]` 路由，属架构级变更        |
| REV-12 | `docs/tasks.md` 内 2026-12-02、12-06 的验证表仍写 48/49 用例、155/164 页                                            | 作为历史快照合理，建议在表头加「历史快照」标注，避免与实际 123 用例 / 298 页混淆           |
| REV-13 | `.gitignore` 的 `*.txt` 通配范围偏大，仅 `!public/llms.txt` 例外                                                    | 新增文档类 `.txt` 会被静默忽略，建议收窄为具体文件名或目录前缀                             |

## 4. 确认无问题 / 不建议改动

- **未迁移到 `.github/` 的文件**：`CITATION.cff` 必须位于默认分支根目录才能被 GitHub 识别；`Dockerfile`、`.dockerignore` 属构建上下文约定；`.env.example`、`next.config.ts`、`vitest.config.ts`、`eslint.config.mjs`、`stylelint.config.mjs`、`postcss.config.mjs`、`tsconfig.json` 由工具约定位置决定；`RouterSpec.code-workspace` 是本地工作区文件，不入库也不迁移。
- **`dangerouslySetInnerHTML` 4 处**：`app/layout.tsx` 为静态常量脚本，`app/brands/page.tsx`、`app/usage/page.tsx`、`app/components/info-page.tsx` 均为 JSON-LD 且已做 `<` 转义，用法合规。
- **客户端越权导入**：`'use client'` 文件导入 `@/lib/data` 的违例 0 处，符合「客户端只走 summaries」的规范。
- **请求体防护**：4096 字节流式限长、`content-type` 校验、`content-length` 预检、分块超限 413 均有效；访客标识走 `X-Viewer-Id` 请求头，未进入访问日志与分享链接。
- **文件规模**：`app/` 与 `scripts/` 无超过 200 行的源码文件，符合硬规范。
- **SEO 一致性**：sitemap 294 条与路由表一致；`robots.txt` 显式放行 10 类生成式引擎抓取方并只屏蔽 `/api/`；canonical / OG / JSON-LD 统一由 `buildPageMetadata` 与 JsonLd 组件产出。

## 5. 本轮验证

`format:check`、`lint`、`typecheck`、`check:i18n`、`lint:docs`、`test:coverage`、`build:data`、`build` 全部通过；互动模块覆盖率进入统计口径后仍高于 85% 阈值。
