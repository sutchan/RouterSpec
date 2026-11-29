# RouterSpec 贡献指南

本项目以 `docs/tasks.md` 为唯一任务来源，以 `docs/README.md` 为文档索引。提交代码前请完成下述门禁。

## 环境准备

- Node.js **22.23.5**（与 `.nvmdrc`、`package.json engines`、CI 一致）
- npm 随 Node 22.23.5 配套版本
- 安装依赖：`npm ci`

## 分支命名

| 类型      | 分支示例                                  |
| --------- | ----------------------------------------- |
| 新功能    | `feature/spec-table-shared-rows`          |
| 缺陷修复  | `fix/storage-toast`                       |
| 紧急修复  | `hotfix/route-error-boundary`             |
| 发布准备  | `release/0.13.25`                         |
| 文档/配置 | `docs/task-sync` / `chore/ci-format-gate` |

主分支为 `main`，集成分支为 `develop`；PR 目标分支按当前发布策略选择。

## 提交信息

采用 Conventional Commits：

```text
<type>: <简短描述>

[可选正文]
```

`type` 取 `feat` / `fix` / `docs` / `style` / `refactor` / `test` / `chore` / `perf` / `ci` / `revert`。描述使用小写动词开头、不超过 50 字符、无句号结尾。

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

若修改数据，请确认 `public/data/routers.index.json` 已重新生成且无未提交差异；若修改三语词条，请确认键集合一致。

## PR 清单

- [ ] 变更只对应 `docs/tasks.md` 中的一项或多项任务，完成后同步任务状态
- [ ] 新增或修改的逻辑有对应测试，覆盖率门禁未下降
- [ ] 文档、API 契约与语义化 `id` 若受影响已同步更新
- [ ] 未提交密钥、Token、临时脚本或构建产物
- [ ] 不删除 `RouterSpec.code-workspace`，不在 `.github/` 下新建 `readme.md`
- [ ] CI 全部通过后再请求合并

更多背景见 [文档中心](./docs/README.md)、[项目规范](./docs/project.md) 与 [部署说明](./docs/02-deployment.md)。
