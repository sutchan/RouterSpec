# 路由器详情功能规范

## Requirements

### Requirement: 路由器详情展示
系统 SHALL 在路由器详情页展示完整的硬件参数信息。

#### Scenario: 查看路由器详情
- **WHEN** 用户访问 `/routers/[id]` 页面
- **THEN** 显示路由器的完整规格信息
- **AND** 包含品牌、型号、价格区间、发布日期等基本信息
- **AND** 包含 CPU、内存、闪存、芯片组等详细参数

### Requirement: 用户评价展示
系统 SHALL 在详情页展示该路由器的用户评价列表。

#### Scenario: 查看评价
- **WHEN** 用户访问路由器详情页
- **THEN** 显示该路由器的所有用户评价
- **AND** 显示评分星级、评论内容、用户名称和日期

### Requirement: 提交评价
系统 SHALL 支持用户为路由器提交评价（1-5星）和评论。

#### Scenario: 提交新评价
- **WHEN** 用户填写评价表单并提交
- **THEN** 评价数据保存到 LocalStorage
- **AND** 页面自动刷新显示新评价

### Requirement: 添加对比
系统 SHALL 提供从详情页添加路由器到对比列表的功能。

#### Scenario: 从详情页添加对比
- **WHEN** 用户点击"添加到对比"按钮
- **THEN** 路由器被添加到对比列表
- **AND** 显示成功提示

### Requirement: 分享功能
系统 SHALL 提供分享路由器信息的功能。

#### Scenario: 复制分享链接
- **WHEN** 用户点击分享按钮
- **THEN** 优先使用 Web Share API，不支持时回退到剪贴板复制
- **AND** 显示复制成功提示
