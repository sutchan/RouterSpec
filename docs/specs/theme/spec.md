# 主题切换功能规范

## Requirements

### Requirement: 主题支持

系统 SHALL 支持两种主题模式：深色模式（dark）和浅色模式（light）。

#### Scenario: 在设置面板切换主题

- **WHEN** 用户打开 Header 的设置面板并在「外观」中选择浅色或深色
- **THEN** 页面主题在深色和浅色之间切换
- **AND** 当前主题设置持久化到 LocalStorage

### Requirement: 主题持久化

系统 SHALL 将用户主题偏好持久化到 LocalStorage。

#### Scenario: 主题设置持久化

- **WHEN** 用户切换主题
- **THEN** 当前主题保存到 LocalStorage，key 为 `routerspec_theme`
- **AND** 刷新页面后保持用户选择的主题

### Requirement: 默认主题

系统 SHALL 默认使用深色模式。

#### Scenario: 首次访问主题选择

- **WHEN** 用户首次访问网站
- **THEN** 默认使用深色模式显示

### Requirement: 主题上下文

系统 SHALL 提供 `ThemeContext` 和 `useTheme()` Hook 供组件使用。

#### Scenario: 使用主题上下文

- **WHEN** 组件调用 `useTheme()`
- **THEN** 返回包含 `theme`、`setTheme` 和 `toggleTheme` 的上下文对象
- **AND** `toggleTheme` 为 Context API，当前 UI 入口位于设置面板而非独立按钮

### Requirement: DOM 类名更新

系统 SHALL 在主题切换时更新 `document.documentElement` 的类名。

#### Scenario: 主题类名更新

- **WHEN** 主题切换为深色或浅色
- **THEN** `document.documentElement` 先移除 `dark` 与 `light` 类，再添加当前主题类
- **AND** `style.colorScheme` 同步为当前主题
