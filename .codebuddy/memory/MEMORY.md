# 长期记忆 (MEMORY.md)

## 项目协作偏好

- **容器语义化 id 规则（用户硬性要求，2026-08-10）**
  - 代码里所有 UI 容器（根 div/section/main/aside/header/footer/article、关键布局块、弹层、卡片、网格、列表、行、设置控件等）必须加语义化 `id`，便于调试。
  - 命名约定：kebab-case，简短描述用途，如 `router-card`、`spec-table-view`、`mobile-filter-panel`、`settings-body`、`error-fallback`。
  - 适用：所有 `app/**/*.tsx` 中渲染出的布局容器。ui 原子组件（button/badge/input/skeleton/separator/dialog 基础壳等通用库组件）不打 id；纯 Provider/Schema script 不打 id；交互元素（纯 button/链接）无需 id。
