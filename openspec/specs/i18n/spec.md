# 国际化功能规范

## Requirements

### Requirement: 多语言支持
系统 SHALL 支持至少两种语言：中文（简体）和英文。

#### Scenario: 语言切换
- **WHEN** 用户点击语言切换按钮
- **THEN** 页面内容切换到对应语言
- **AND** 当前语言设置持久化到 LocalStorage

### Requirement: 翻译函数
系统 SHALL 提供统一的翻译函数 `t(key)`。

#### Scenario: 使用翻译函数
- **WHEN** 组件调用 `t('home.title')`
- **THEN** 返回对应语言的翻译文本

### Requirement: 字符串插值
系统 SHALL 支持翻译文本中的变量替换。

#### Scenario: 插值翻译
- **WHEN** 调用 `t('router.count', { count: 191 })`
- **THEN** 返回包含变量值的翻译文本，如"共 191 款路由器"

### Requirement: 语言持久化
系统 SHALL 将用户语言偏好持久化到 LocalStorage。

#### Scenario: 语言设置持久化
- **WHEN** 用户切换语言
- **THEN** 当前语言保存到 LocalStorage，key 为 `routerspec_locale`
- **AND** 刷新页面后保持用户选择的语言

### Requirement: 默认语言
系统 SHALL 在首次访问时使用浏览器语言或默认语言（中文）。

#### Scenario: 首次访问语言选择
- **WHEN** 用户首次访问网站
- **AND** 浏览器语言为中文
- **THEN** 默认使用中文显示
- **AND** 浏览器语言为英文时，默认使用英文显示
