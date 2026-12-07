# RouterSpec Release Notes 模板

> 用途：GitHub Release 正文模板。发布前复制本模板，替换占位内容；分类由 [`.github/release.yml`](../.github/release.yml) 自动生成时，保留自动分类并补写「摘要 / 升级说明 / 验证」三段。

## RouterSpec vX.Y.Z

**发布日期**：YYYY-MM-DD
**对比基线**：vX.Y.(Z-1)
**在线站点**：https://router.appti.cn/

### 摘要

用 2–3 句话说明本版本解决了什么问题、对哪类用户有直接价值，以及是否有破坏性变更。避免只罗列 commit。

### 亮点

- **功能**：一句话说明用户可见的新能力。
- **数据**：新增/修正多少机型、品牌或官网图；说明数据口径变化。
- **体验**：列表、详情、对比、设置或无障碍的关键改进。
- **性能**：构建、首屏、图片或静态渲染的可测量变化。

### 修复

- 列出用户可感知的缺陷，写清触发条件与修复结果。
- 安全修复只写影响范围与升级建议，不在补丁发布前披露利用细节。

### 升级说明

- 是否需要更新环境变量、Blob 配置、CSP 或数据文件。
- 是否有破坏性变更；如有，给出迁移步骤。
- 数据库/本地存储键是否变化；旧数据是否兼容。

### 验证

- [ ] `npm run build:data`
- [ ] `npm run check:i18n`
- [ ] `npm run lint:docs`
- [ ] `npm run format:check`
- [ ] `npm run lint`
- [ ] `npm run lint:css`
- [ ] `npm run typecheck`
- [ ] `npm run test:coverage`
- [ ] `npm run build`
- [ ] 线上首页、列表、详情、对比、`/sitemap.xml`、`/robots.txt`、`/llms.txt` 可访问

### 相关链接

- 完整变更记录：[CHANGELOG.md](../CHANGELOG.md)
- 文档中心：[docs/README.md](./README.md)
- 数据口径：[docs/04-api.md](./04-api.md)
- 机型图说明：[docs/router-images.md](./router-images.md)
- SEO/GEO 方案：[docs/github-seo.md](./github-seo.md)
