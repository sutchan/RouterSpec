# 导航功能规范

## Requirements

### Requirement: 顶部导航栏

系统 SHALL 在所有页面顶部显示导航栏，采用 Apple 风格磨砂玻璃效果，包含品牌 Logo、导航菜单和对比按钮。

#### Scenario: 导航栏展示

- **WHEN** 用户访问任何页面
- **THEN** 顶部导航栏显示品牌 Logo、导航链接和对比按钮
- **AND** 使用磨砂玻璃效果（`backdrop-blur-xl bg-white/60`（滚动后 `bg-white/80`））
- **AND** 品牌 Logo 使用 SVG 图标 + `rounded-lg bg-gradient-to-br from-brand-500 to-brand-600` 渐变背景
- **AND** 导航链接包括：首页、全部路由器、对比、使用说明
- **AND** 导航栏高度：`h-14`（移动端）/ `h-16`（桌面端）

### Requirement: 导航链接激活状态

系统 SHALL 在导航链接激活时显示底部线条动画。

#### Scenario: 激活链接样式

- **WHEN** 用户访问某个页面
- **THEN** 对应导航链接显示激活状态
- **AND** 使用 `nav-link active` 类，底部线条从 0% 扩展到 100% 宽度
- **AND** 激活颜色：`text-brand-600 dark:text-brand-400`
- **AND** 悬停颜色：`text-zinc-600 dark:text-zinc-400` 变为 `text-zinc-900 dark:text-zinc-200`

### Requirement: 对比按钮

系统 SHALL 在导航栏右侧显示对比按钮，使用品牌色设计。

#### Scenario: 对比按钮展示

- **WHEN** 用户访问任何页面
- **THEN** 导航栏右侧显示对比按钮
- **AND** 使用 `rounded-full bg-brand-600` 全圆角设计
- **AND** 图标：`BarChart2`
- **AND** 悬停效果：`hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25`
- **AND** 移动端仅显示图标，桌面端显示图标 + 文字

### Requirement: 移动端导航

导航栏 SHALL 支持移动端响应式设计，使用汉堡菜单和底部导航。

#### Scenario: 移动端汉堡菜单

- **WHEN** 在移动设备上点击汉堡菜单按钮
- **THEN** 显示全屏导航菜单（磨砂玻璃背景 `backdrop-blur-xl bg-white/95`）
- **AND** 每个导航项使用圆角卡片（`rounded-xl`），激活状态使用品牌色背景（`bg-brand-50 dark:bg-brand-900/20`）
- **AND** 每个导航项带图标（Home、Search、BarChart2、HelpCircle）
- **AND** 显示设置入口；主题与语言在设置面板中切换

### Requirement: 底部导航栏（移动端）

系统 SHALL 在移动端底部显示固定导航栏。

#### Scenario: 移动端底部导航

- **WHEN** 在移动设备上访问网站
- **THEN** 底部显示 4 个导航项：首页、全部路由器、对比、使用说明
- **AND** 使用 `mobile-nav-item` 类，激活状态使用 `active` 类（品牌色）
- **AND** 使用磨砂玻璃背景（`backdrop-blur-xl bg-white/95`）
- **AND** 每个导航项包含图标和文字标签
- **AND** 导航项文字标签大小：`text-[10px]`

### Requirement: 底部对比栏

系统 SHALL 在底部显示对比栏，展示已添加到对比列表的路由器，采用 Apple 风格磨砂玻璃效果。

#### Scenario: 对比栏展示

- **WHEN** 用户添加路由器到对比列表
- **THEN** 底部对比栏显示已添加的路由器名称标签
- **AND** 使用磨砂玻璃效果（`backdrop-blur-xl bg-white/95 shadow-2xl`）
- **AND** 显示对比数量和"查看对比"按钮（`bg-brand-600`）

#### Scenario: 对比栏隐藏

- **WHEN** 对比列表为空
- **THEN** 底部对比栏不显示

## 设计细节（Apple 风格）

### Header

- 磨砂玻璃：`sticky top-0 z-50 backdrop-blur-xl bg-white/60 border-b border-zinc-200/60（滚动后 bg-white/80）`
- Logo 图标：`h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600`
- 导航间距：`gap-1`（桌面端）
- 移动端菜单：全屏覆盖，磨砂玻璃背景，圆角卡片

### Nav Link 激活动画

```css
.nav-link::after {
  position: absolute;
  bottom: -4px;
  left: 50%;
  width: 0;
  height: 2px;
  background-color: #059669;
  border-radius: 1px;
  transition: all 0.2s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after {
  width: 60%;
}
.nav-link.active::after {
  width: 100%;
}
```

### 移动端底部导航

- 背景：`border-t border-zinc-200 bg-white/95 backdrop-blur-xl`
- 激活颜色：`text-brand-600 dark:text-brand-400`
- 非激活颜色：`text-zinc-500 dark:text-zinc-400`
- 导航项间距：`gap-0.5`
- 文字标签大小：`text-[10px]`

### 底部对比栏

- 背景：`border-t border-zinc-200/60 bg-white/95 backdrop-blur-xl shadow-2xl`
- 按钮：`rounded-full bg-brand-600 hover:bg-brand-500 shadow-sm shadow-brand-500/20`
- Chip 标签：`rounded-full bg-zinc-100 dark:bg-zinc-800`
- 数字高亮颜色：`text-brand-600 dark:text-brand-400`
