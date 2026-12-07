# 首页功能规范

## Requirements

### Requirement: Hero 区域展示

系统 SHALL 在首页顶部展示 Hero 区域，采用 Apple 风格极简设计，介绍产品核心价值。

#### Scenario: 查看首页 Hero

- **WHEN** 用户访问首页 `/`
- **THEN** 显示 Hero 区域，使用全宽背景、点阵水印、渐变装饰环
- **AND** 使用渐进式动画（slideUp + stagger 延迟）依次展示：Badge 标签、标题、副标题、CTA 按钮、分享按钮
- **AND** 标题使用 `text-4xl` ~ `text-7xl` 大字号、`gradient-text` 渐变文字
- **AND** 显示品牌 Badge 标签（机型与品牌数量由数据动态计算，文案经 `{count}`/`{brands}` 插值）
- **AND** 显示"浏览全部路由器"主 CTA 按钮（`rounded-full bg-brand-600`）和"开始对比"次要按钮
- **AND** Hero 区域上下内边距为 `py-16`（移动端）/ `sm:py-24`（平板）/ `lg:py-32`（桌面），提供充足留白

### Requirement: 数据统计卡片

系统 SHALL 在 Hero 区域下方展示数据统计卡片网格。

#### Scenario: 查看统计数据

- **WHEN** 用户滚动至统计数据区域
- **THEN** 显示 4 个统计卡片：路由器款数、品牌数、参数项数、24/7 在线查询
- **AND** 路由器款数、品牌数由精简索引动态计算，参数项数由首条全量数据字段数动态计算（当前 30 项）
- **AND** 每个卡片使用 `stat-card` 悬停效果（`translateY(-2px) + shadow`）
- **AND** 数值使用 `text-3xl` ~ `text-5xl` 大字号 + `gradient-text` 渐变文字
- **AND** 响应式布局：2 列（移动端）、4 列（桌面端）

### Requirement: 功能卡片展示

系统 SHALL 在首页展示三大核心特性卡片，采用 Apple 风格圆角卡片设计。

#### Scenario: 查看功能卡片

- **WHEN** 用户访问首页
- **THEN** 显示三个功能卡片：硬核参数、无线规格、性能对比
- **AND** 每个卡片包含圆角图标容器（`rounded-2xl` + 品牌色背景）、标题和描述
- **AND** 卡片使用 `rounded-2xl` 圆角，悬停时边框变色 + 阴影提升
- **AND** 响应式布局：1 列（移动端）、3 列（桌面端）

### Requirement: 品牌一览展示

系统 SHALL 在首页展示品牌卡片网格，并按品牌跳转带初始筛选的路由器列表。

#### Scenario: 浏览品牌一览

- **WHEN** 用户滚动至品牌一览区域
- **THEN** 显示品牌数量眉标，文案经 `{count}` 插值
- **AND** 每个品牌卡片显示中英文品牌名与机型数量（数量经 `{count}` 插值）
- **AND** 点击品牌卡片跳转到 `/routers?brand=<encodedBrand>`，列表页按该品牌初始筛选

### Requirement: 热门路由器推荐

系统 SHALL 在首页展示热门路由器推荐列表，采用 Apple 风格卡片设计。

#### Scenario: 查看热门推荐

- **WHEN** 用户访问首页
- **THEN** 显示热门路由器推荐区域，标题使用 `text-2xl` ~ `text-3xl` 大字号
- **AND** 展示精简索引数据顺序中的前 4 款路由器卡片
- **AND** 提供"查看全部"链接跳转到列表页，带箭头图标和悬停动画
- **AND** 响应式布局：1 列（移动端）、2 列（平板）、4 列（桌面端）

### Requirement: 分享功能

系统 SHALL 提供一键复制推广文案的功能。

#### Scenario: 复制推广文案

- **WHEN** 用户点击分享按钮
- **THEN** 推广文案被复制到剪贴板
- **AND** 显示复制成功提示

## 设计细节（Apple 风格）

### Hero 区域

- 背景：`bg-gradient-to-br from-brand-50 via-white to-brand-50/30`
- 点阵水印：`radial-gradient(circle, #059669 1px, transparent 1px)` 24px 间距
- 渐变装饰环：`border-brand-400/20` 圆环，右上角定位
- 标题：`text-4xl font-extrabold tracking-tight`，渐变文字 `gradient-text`
- 副标题：`text-base` ~ `text-xl`，`text-zinc-500`
- CTA 按钮：`rounded-full bg-brand-600 px-8 py-3.5`
- 内边距：`py-16 sm:py-24 lg:py-32`
- 动画：`animate-slide-up stagger-1` ~ `stagger-5`

### 统计卡片

- 布局：`grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6`
- 样式：`rounded-xl sm:rounded-2xl border border-zinc-200 bg-white`
- 悬停：`stat-card` 类（`translateY(-2px) + shadow`）
- 数值：`text-3xl sm:text-4xl lg:text-5xl font-extrabold gradient-text`

### 功能卡片

- 图标容器：`h-14 w-14 sm:h-20 sm:w-20 rounded-2xl` + 品牌色背景
- 卡片：`rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8`
- 悬停：`hover:border-brand-500/30 hover:shadow-lg`
