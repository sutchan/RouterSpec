# 变更记录 (Changelog)

本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/) 规范。

## [v0.13.0] - 2026-08-09

### 修复 (fix)
- 修复分享按钮 `t('share')` 缺失翻译键导致渲染 undefined 的问题（改用 `share.label`）。
- 修复对比页错误的 `transition-hover` 样式类名（改为 `transition-colors`）。
- 修复 404 页 `window.history.back()` 三元表达式语句触发的 `no-unused-expressions` lint 错误（改为 if/else）。
- 修复对比内容组件引用的模块路径别名 `@/compare/*`（改为相对路径 `./`）。

### 重构 (refactor)
- 拆分超过 200 行的源码文件为合理模块：
  - `header.tsx` → 提取 `nav-links.tsx`、`mobile-menu.tsx`。
  - `search-filters.tsx` → 提取 `mobile-filter-panel.tsx`、`sort-controls.tsx`。
  - `compare-content.tsx` → 提取 `compare-row.tsx`、`popular-routers.tsx`。
- 移除 `search-filters` 冗余的 `brands`/`wifiStandards` props，统一使用 `ROUTER_BRANDS`/`WIFI_STANDARDS` 常量。

### 国际化 (i18n)
- 消除 UI 硬编码中英文文本，主页 hero/stats/features/featured、语言切换器、错误边界、页脚统计与版本号、卡片 toast 全部改用 `t()` 翻译键。
- 新增翻译键：`hero.badge`、`stats.*`、`whyChoose.*`、`lang.*`、`list.resultCount`、`list.showing`、`footer.stats.*`、`error.retry`、`toast.compare*`。
- 补充 en/zh-CN 双语对称键，确保多语言切换全覆盖。

### 文档 (docs)
- 统一所有文件头部版本注释、`package.json` 与 `constants.ts` 的 `APP_VERSION` 至 `v0.13.0`。
- 新增本 CHANGELOG。

### 规范对齐
- 代码对齐 `openspec/` 与 `prototype/` 规范（品牌色、圆角、触控目标、aria 标签、国际化禁止硬编码）。

---

## [v0.12.0] 及之前

历史发布记录见 Git 提交历史。
