# 404 页面规范

## Requirements

### Requirement: 404 页面显示
系统 SHALL 在路由未找到时显示 404 页面。

#### Scenario: 访问不存在的页面
- **WHEN** 用户访问不存在的路由
- **THEN** 显示 404 页面
- **AND** 显示友好的错误信息

### Requirement: 404 页面内容
系统 SHALL 显示 404 页面包含以下元素。

#### Scenario: 页面元素
- **WHEN** 用户看到 404 页面
- **THEN** 显示错误图标
- **AND** 显示错误标题
- **AND** 显示错误描述
- **AND** 提供返回首页按钮
- **AND** 提供返回列表页按钮

### Requirement: 多语言支持
系统 SHALL 支持 404 页面的多语言翻译。

#### Scenario: 翻译支持
- **WHEN** 用户切换语言
- **THEN** 404 页面内容切换到对应语言

### Requirement: 返回首页
系统 SHALL 提供返回首页的链接。

#### Scenario: 点击返回首页
- **WHEN** 用户点击「返回首页」按钮
- **THEN** 导航到首页

### Requirement: 返回列表页
系统 SHALL 提供返回路由器列表页的链接。

#### Scenario: 点击返回列表页
- **WHEN** 用户点击「返回列表页」按钮
- **THEN** 导航到 /routers 页面
