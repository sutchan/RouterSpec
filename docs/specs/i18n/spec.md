# 国际化功能规范

> 语言优先级：简体中文（`zh`，默认）→ 繁体中文（`zh-Hant`）→ 英文（`en`）；繁中/英文缺失词条回退简中。
> `html lang` 依次为 `zh` / `zh-Hant` / `en`；LocalStorage 偏好写入 `routerspec_locale` 并做枚举校验。

## Requirements

### Requirement: 多语言支持

系统 SHALL 支持三种语言：简体中文、繁体中文（台湾用语）与英文，设置面板覆盖全部语言。

#### Scenario: 语言切换

- **WHEN** 用户在设置面板「语言」选项中选择目标语言
- **THEN** 页面内容切换到对应语言
- **AND** 当前语言设置持久化到 LocalStorage

### Requirement: 翻译函数

系统 SHALL 提供统一的翻译函数 `t(key)`。

#### Scenario: 使用翻译函数

- **WHEN** 组件调用 `t('hero.title')`
- **THEN** 返回对应语言的翻译文本

### Requirement: 字符串插值

系统 SHALL 通过独立的 `interpolate()` 方法支持翻译文本中的变量替换。

#### Scenario: 插值翻译

- **WHEN** 组件调用 `interpolate(t('list.resultCount'), { count: N })`
- **THEN** 返回包含变量值的翻译文本，如"共 N 款路由器"（N 为运行时从数据计算的数量）
- **AND** 数值由数据动态计算，禁止硬编码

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
