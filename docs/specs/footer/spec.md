# 页脚功能规范

## Requirements

### Requirement: 页脚展示

系统 SHALL 在所有页面底部显示页脚，包含品牌信息、快速链接、关于链接和统计数据，采用 Apple 风格设计。

#### Scenario: 页脚展示

- **WHEN** 用户滚动到页面底部
- **THEN** 显示页脚区域
- **AND** 使用品牌渐变 Logo（SVG 图标 + `rounded-lg bg-gradient-to-br from-brand-500 to-brand-600`）
- **AND** 品牌名称使用渐变文字：`Router<span class="gradient-text">Spec</span>`
- **AND** 显示项目描述文字（`text-sm text-zinc-500`）
- **AND** 显示 GitHub 链接带 ExternalLink 图标
- **AND** 四列布局：品牌信息、快速链接、关于、统计数据
- **AND** 底部显示版权信息和版本号（`V{语义版本}· build {yymmddhhmm}`，由 `app/lib/version.ts` 生成）
- **AND** 使用底部分割线（`border-t border-zinc-200 dark:border-zinc-800`）

### Requirement: 页脚链接

页脚 SHALL 提供快速导航链接，带图标和悬停效果。

#### Scenario: 查看页脚链接

- **WHEN** 用户查看页脚
- **THEN** 快速链接包括：首页、全部路由器、对比工具、使用说明
- **AND** 关于链接包括：免责声明
- **AND** 每个链接带对应图标（Home、Search、BarChart2、FileText、Shield）
- **AND** 悬停效果：`hover:text-zinc-900 dark:hover:text-white`

## 设计细节（Apple 风格）

### 品牌 Logo

- 图标：`h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 shadow-sm shadow-brand-500/25`
- 文字：`text-lg font-extrabold tracking-tight`，Spec 部分使用 `gradient-text`

### 布局

- 容器：`page-container py-10 sm:py-12`（`.page-container` 为全站宽度与水平内边距单一来源）
- 网格：`grid-cols-2 md:grid-cols-4 gap-8`
- 标题：`mb-4 text-sm font-bold text-zinc-900 dark:text-white`

### 底部信息

- 分割线：`mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800`
- 版权：`text-sm text-zinc-500`
- 版本：`rounded bg-zinc-100 px-2 py-1 font-mono text-xs text-zinc-600 dark:bg-zinc-800`
