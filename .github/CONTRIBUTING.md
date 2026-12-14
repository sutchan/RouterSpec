# RouterSpec 贡献指南

感谢你愿意改进 RouterSpec。本项目以 [`docs/tasks.md`](../docs/tasks.md) 为唯一任务源，以 [`docs/README.md`](../docs/README.md) 为文档索引；提交代码、数据、图片或文档前，请完成本文门禁。

## 开始之前

- **先搜再提**：在 [Issues](https://github.com/sutchan/RouterSpec/issues) 和现有 PR 中确认问题尚未被处理。
- **一个 PR 只做一件事**：数据修正、功能、重构、文档和依赖升级尽量分开，便于审查与回滚。
- **涉及安全漏洞**：不要公开提交可利用细节，按 [SECURITY.md](./SECURITY.md) 私密报告。
- **社区交流**：所有参与行为受 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) 约束。
- **许可约定**：提交即表示你同意以本项目的 [MIT License](../LICENSE) 授权你的贡献；不要提交来源不明或许可证不兼容的代码、数据与图片。

## 环境准备

- Node.js **24.x**（`package.json` 的 `engines` 与 CI 同为 `24.x`，`.nvmdrc` 固定 `24.24.0`）
- npm（随 Node 24.x 配套）
- Git，以及可用的 GitHub 账号
- 可选：Vercel 账号与 Blob 存储，用于官网机型图

```bash
git clone https://github.com/sutchan/RouterSpec.git
cd RouterSpec
npm ci
npm run dev
```

站点默认运行在 `http://localhost:3000`。公开站点域名由 `NEXT_PUBLIC_SITE_URL` 注入，默认 `https://router.appti.cn`。

## 分支与提交

### 分支命名

| 类型      | 分支示例                                  |
| --------- | ----------------------------------------- |
| 新功能    | `feature/spec-table-shared-rows`          |
| 缺陷修复  | `fix/storage-toast`                       |
| 紧急修复  | `hotfix/route-error-boundary`             |
| 发布准备  | `release/0.13.32`                         |
| 文档/配置 | `docs/task-sync` / `chore/ci-format-gate` |

主分支为 `main`，集成分支为 `develop`；PR 目标分支按当前发布策略选择。

### 提交信息

采用 Conventional Commits：

```text
<type>: <简短描述>

[可选正文]
```

`type` 取 `feat` / `fix` / `docs` / `style` / `refactor` / `test` / `chore` / `perf` / `ci` / `revert`。描述使用小写动词开头、不超过 50 字符、无句号结尾。一个提交只做一类变更；不要在同一提交中混入格式化、版本戳和无关文件。

## 提交前门禁

按以下顺序全部通过后再提交：

```bash
npm run build:data
npm run check:i18n
npm run lint:docs
npm run format:check
npm run lint
npm run lint:css
npm run typecheck
npm run test:coverage
npm run build
```

补充要求：

- 修改 `data/routers.json` 后，确认 `public/data/routers.index.json` 已重新生成且无未提交差异。
- 修改三语词条后，确认 `check:i18n` 输出的键集合一致，不以硬编码文案绕过。
- 新增或修改交互时，同步检查语义化 `id`、`aria-*`、键盘焦点和移动端布局。
- 新增源码文件原则上不超过 200 行；超过时按职责拆分为组件、Hook 或工具模块。
- 不提交密钥、Token、Cookie、真实用户数据、临时脚本、构建产物或与变更无关的格式化噪声。

## 数据与图片贡献

### 新增或修正路由器

1. 确认厂商、型号、发布年份和字段口径；`id` 使用稳定的 kebab-case，且全局唯一。
2. 在 `data/routers.json` 中补齐字段；无法核实的字段留空，不要猜测。
3. 运行 `npm run build:data` 生成客户端索引。
4. 如涉及三语名称、品牌或描述，补齐 `app/lib/i18n/` 对应词条。
5. 在 PR 中附上官网来源链接和核对日期。

### 新增官网机型图

严格按 [`docs/router-images.md`](../docs/router-images.md) 执行：只使用厂商官网同型号白底图，统一 900×900 WebP，上传到 Vercel Blob 后登记映射；未匹配型号继续回退品牌图，**不要用第三方图冒充官网图**。

## 代码与文档规范

- 页面与组件遵循 [`prototype/design-system.md`](../prototype/design-system.md)、[`prototype/component-library.md`](../prototype/component-library.md) 和 [`prototype/interaction-standards.md`](../prototype/interaction-standards.md)。
- 业务规则、数据契约和目录约定以 [`docs/project.md`](../docs/project.md) 与 [`docs/README.md`](../docs/README.md) 为准。
- 新增页面或组件时，同步更新文档、API 契约、i18n 词条和测试；不要只改代码不改说明。
- SEO/GEO 相关改动遵循 [`docs/specs/seo/spec.md`](../docs/specs/seo/spec.md) 与 [`docs/github-seo.md`](../docs/github-seo.md)，保持 title、description、canonical、hreflang、sitemap 与 JSON-LD 一致。
- 任务状态以 `docs/tasks.md` 为准；完成后迁移到 `docs/tasks-done.md`，两处不重复、不丢失时间戳。

## PR 清单

- [ ] 变更对应 `docs/tasks.md` 中的一项或多项任务，完成后同步任务状态
- [ ] 新增或修改的逻辑有对应测试，覆盖率门禁未下降
- [ ] 文档、API 契约、i18n 与语义化 `id` 已同步更新
- [ ] 数据文件与客户端索引一致，图片有官网来源与核对记录
- [ ] 未提交密钥、Token、临时脚本或构建产物
- [ ] 不删除 `RouterSpec.code-workspace`，不在 `.github/` 下新建 `readme.md`
- [ ] CI 全部通过后再请求合并

## 发布流程

1. 确认 `main` 的 CI 全绿，工作区干净。
2. 按项目版本策略更新 `package.json`、`package-lock.json`、`CHANGELOG.md` 与文档版本戳。
3. 推送 `vX.Y.Z` 标签，使用 `.github/release.yml` 分类生成 Release Notes，并按 [`docs/release-template.md`](../docs/release-template.md) 补齐摘要、升级说明与验证方式。
4. 发布后复查线上首页、列表页、详情页、对比页、sitemap、robots 与 `llms.txt`。

更多背景见 [文档中心](../docs/README.md)、[项目规范](../docs/project.md)、[部署说明](../docs/02-deployment.md) 与 [GitHub SEO/GEO 方案](../docs/github-seo.md)。
