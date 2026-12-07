# 404 页面规范

## Requirements

### Requirement: 404 错误页面

系统 SHALL 在访问不存在的路由时显示 404 错误页面，采用 Apple 风格渐变圆形设计。

#### Scenario: 查看 404 页面

- **WHEN** 用户访问不存在的路由
- **THEN** 显示 404 错误页面
- **AND** 页面居中展示，最小高度为 `calc(100vh - 4rem)`
- **AND** 背景使用渐变叠加：`bg-gradient-to-br from-zinc-50 via-white to-zinc-50`
- **AND** 使用 `blur-2xl` 渐变圆形作为背景装饰（品牌色 + 蓝色）
- **AND** 使用点阵水印：`radial-gradient(circle, #059669 1px, transparent 1px)` 24px 间距
- **AND** 显示大尺寸图标容器（`h-24 w-24 sm:h-28 sm:w-28`），使用品牌色渐变背景
- **AND** 显示 `WifiOff` 图标
- **AND** 显示大字号 404 标识（`text-8xl font-black tracking-tighter`，半透明）
- **AND** 显示错误标题和描述文字
- **AND** 提供"返回首页"主 CTA 按钮（`rounded-full bg-brand-600`）和"返回列表"次要按钮（无历史时回首页）
- **AND** 按钮响应式布局：移动端垂直排列，桌面端水平排列

## 设计细节（Apple 风格）

### 背景装饰

- 渐变圆形 1：`right-20 top-20 h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-brand-200/20 blur-2xl animate-pulse`
- 渐变圆形 2：`-bottom-16 -left-16 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-blue-200/20 blur-2xl animate-pulse`

### 图标容器

- 尺寸：`h-24 w-24 sm:h-28 sm:w-28`
- 样式：`rounded-full bg-gradient-to-br from-brand-100 to-brand-200`
- 图标：`WifiOff`，`h-12 w-12 sm:h-14 sm:w-14 text-brand-600`

### 操作按钮

- 主 CTA：`rounded-full bg-brand-600 px-6 py-3 hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25`
- 次要：`rounded-full border border-zinc-200 bg-white px-6 py-3 hover:bg-zinc-50`
