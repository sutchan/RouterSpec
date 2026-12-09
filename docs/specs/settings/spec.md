# 应用设置功能规范

> 设置面板（`app/components/settings-dialog.tsx`）共 7 项：外观、语言、商品型号主图、默认排序、每页数量、紧凑密度、减少动画。
> 其中「外观」「语言」分别委托 `ThemeContext` / `TranslationContext` 管理；其余 5 项由 `SettingsContext` 管理。
> 所有偏好经 `use-stored-state.ts` 的 hydration 模式持久化（SSR 默认值 → 挂载后恢复），禁止渲染期读 localStorage。

## Requirements

### Requirement: 设置状态管理

系统 SHALL 通过 `SettingsContext` 集中管理应用设置。

#### Scenario: 读取与修改设置

- **WHEN** 组件调用 `useSettings()`
- **THEN** 可读取 `showModelImage` / `defaultSort` / `pageSize` / `compactDensity` / `reduceMotion`
- **AND** 每项均有对应 setter，修改后立即持久化到 LocalStorage（key: `routerspec_settings`）

### Requirement: 设置持久化与校验

系统 SHALL 对持久化的设置做类型与枚举校验。

#### Scenario: 合法设置加载

- **WHEN** localStorage 中存在通过 `isValidSettings` 校验的设置
- **THEN** 挂载后恢复为该设置

#### Scenario: 非法设置回退

- **WHEN** 存储数据缺少字段、类型错误或枚举非法
- **THEN** 使用默认值（主图开、排序 date、每页 12、紧凑关、减少动画关）并输出警告

### Requirement: 密度与动画生效方式

系统 SHALL 通过 `<html>` 的 data 属性使紧凑密度与减少动画全局生效。

#### Scenario: 切换紧凑密度或减少动画

- **WHEN** 用户切换 `compactDensity` 或 `reduceMotion`
- **THEN** `document.documentElement` 的 `data-density` / `data-reduce-motion` 同步更新
- **AND** 全局 CSS 按该属性调整间距、列表列数、图台比例与动画，无需逐组件改动

### Requirement: 商品型号主图开关

系统 SHALL 以「商品型号主图」开关控制详情页、快速预览与列表卡片的图台来源，默认开启。

#### Scenario: 开关关闭

- **WHEN** `showModelImage` 为 false
- **THEN** 详情页、快速预览与列表卡片图台显示中性占位图 `/images/placeholder-router.svg`

#### Scenario: 开关开启

- **WHEN** `showModelImage` 为 true
- **THEN** 命中官网图映射的机型显示 Vercel Blob 机型图，未命中机型回退品牌 Logo

### Requirement: 列表行为设置

系统 SHALL 使默认排序与每页数量设置在路由器列表页生效。

#### Scenario: 修改默认排序或每页数量

- **WHEN** 用户修改 `defaultSort`（date/price/model）或 `pageSize`（12/24/48）
- **THEN** 列表页的排序与分页大小按新设置生效
- **AND** 刷新页面后保持

### Requirement: 设置入口与无障碍

系统 SHALL 在全端提供设置入口，且面板可访问。

#### Scenario: 打开设置面板

- **WHEN** 用户点击导航栏设置按钮（桌面与移动端均可见）
- **THEN** 打开设置对话框（Radix Dialog，Esc/遮罩可关闭，焦点管理合规）
- **AND** 各设置项带 label 与描述文案（三语覆盖）
