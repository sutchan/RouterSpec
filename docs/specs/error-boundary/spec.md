# 错误边界功能规范

## Requirements

### Requirement: 错误捕获

系统 SHALL 使用 ErrorBoundary 捕获子组件树中的 JavaScript 错误。

#### Scenario: 捕获子组件错误

- **WHEN** 子组件抛出错误
- **THEN** ErrorBoundary 捕获该错误
- **AND** 不会导致整个应用崩溃

### Requirement: 错误回退 UI

系统 SHALL 在错误发生时显示友好的回退 UI。

#### Scenario: 显示错误 UI

- **WHEN** ErrorBoundary 捕获到错误
- **THEN** 显示错误信息页面
- **AND** 包含错误图标、三语标题与错误描述
- **AND** 提供"重试"按钮（重置错误态），未提供返回首页按钮

### Requirement: 自定义回退 UI

系统 SHALL 支持自定义回退 UI。

#### Scenario: 使用自定义回退

- **WHEN** ErrorBoundary 组件传入 `fallback` 属性
- **THEN** 使用自定义的回退 UI 而非默认 UI

### Requirement: 重试功能

系统 SHALL 提供重试入口以重置错误态。

#### Scenario: 重置错误态

- **WHEN** 用户点击"重试"按钮
- **THEN** ErrorBoundary 将 `hasError` 重置为 false 并重新渲染子组件
- **AND** 不调用 `location.reload()`

### Requirement: 路由变化时重挂载

系统 SHALL 在路由变化时重挂载错误边界，避免错误态跨路由残留。

#### Scenario: 切换路由

- **WHEN** `pathname` 发生变化
- **THEN** ErrorBoundary 使用新的 `key` 重新挂载

### Requirement: 错误日志

系统 SHALL 在捕获错误时记录到控制台。

#### Scenario: 记录错误日志

- **WHEN** ErrorBoundary 捕获到错误
- **THEN** 将错误与错误信息输出到 console.error
