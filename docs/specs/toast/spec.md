# Toast 消息提示规范

## Requirements

### Requirement: Toast 消息类型

系统 SHALL 支持四种消息类型：info（信息）、success（成功）、warning（警告）、error（错误）。

#### Scenario: 显示不同类型的消息

- **WHEN** 调用 `showToast(message, type)`
- **THEN** 显示对应类型的 Toast 消息
- **AND** 不同类型有不同的视觉样式

### Requirement: Toast 自动消失

系统 SHALL 在显示后根据类型使用不同时长自动消失。

#### Scenario: 自动消失

- **WHEN** Toast 消息显示
- **THEN** 根据类型使用不同消失时长：
  - `success`: 2.5 秒（快速确认操作成功）
  - `info`: 4 秒（标准信息展示）
  - `warning`: 5 秒（警告需要更多阅读时间）
  - `error`: 5 秒（错误需要足够理解）

### Requirement: Toast 手动移除

系统 SHALL 支持手动关闭 Toast 消息。

#### Scenario: 手动移除消息

- **WHEN** 用户点击关闭按钮
- **THEN** 立即移除该 Toast 消息

### Requirement: Toast 上下文

系统 SHALL 提供 `ToastContext` 和 `useToast()` Hook 供组件使用。

#### Scenario: 使用 Toast 上下文

- **WHEN** 组件调用 `useToast()`
- **THEN** 返回包含 `toasts`、`showToast` 和 `removeToast` 的上下文对象

### Requirement: 多条消息队列

系统 SHALL 支持同时显示多条 Toast 消息。

#### Scenario: 多条消息显示

- **WHEN** 多次调用 `showToast(message)`
- **THEN** 所有消息依次显示在队列中
- **AND** 每条消息独立计时自动消失

### Requirement: 默认消息类型

系统 SHALL 在未指定类型时使用 info 作为默认类型。

#### Scenario: 默认消息类型

- **WHEN** 调用 `showToast(message)` 未指定类型
- **THEN** 使用 info 类型显示消息
