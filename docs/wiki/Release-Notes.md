# 发布说明

RouterSpec 采用语义化版本；`package.json` 的 `version` 是代码版本唯一权威源，`CHANGELOG.md` 记录每次变更。

## 当前版本

- **v0.13.32**（2026-12-07）：全量校准 README、文档与原型事实；本次同时补齐 GitHub 仓库 SEO/GEO、社区健康文件与站点 `llms.txt` / OG 图。

## 发布步骤

1. 确认 `main` 工作区干净、CI 全绿。
2. 更新 `package.json`、`package-lock.json`、`CHANGELOG.md` 与文档版本戳。
3. 运行完整门禁：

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

4. 提交并推送 `vX.Y.Z` 标签。
5. 在 GitHub Releases 页面按 [`docs/release-template.md`](https://github.com/sutchan/RouterSpec/blob/main/docs/release-template.md) 写正文；自动分类由 [`.github/release.yml`](https://github.com/sutchan/RouterSpec/blob/main/.github/release.yml) 提供。
6. 发布后复核首页、`/routers`、详情页、`/compare`、`/sitemap.xml`、`/robots.txt`、`/llms.txt`。

## Release Notes 最低要求

- 摘要：本版本解决什么问题、对谁有价值、是否有破坏性变更。
- 亮点：功能、数据、体验、性能四类中至少写清实际发生的类别。
- 修复：用户可感知的缺陷与触发条件。
- 升级：环境变量、Blob、CSP、数据或本地存储键是否变化。
- 验证：完整门禁清单与线上页面检查结果。

不要只写一行 `Full Changelog`；不要把安全利用细节放在补丁发布前。

## 版本与文档同步

- `CHANGELOG.md` 是历史快照，不改写旧条目。
- `docs/README.md` 维护文档集版本与代码版本的对应关系。
- README、`public/llms.txt`、`CITATION.cff` 中的版本/日期在发版时一并更新。
