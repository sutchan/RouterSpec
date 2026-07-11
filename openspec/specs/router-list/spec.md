# 路由器列表功能规范

## Requirements

### Requirement: 路由器列表展示
系统 SHALL 在路由器列表页展示所有路由器数据，支持分页显示。

#### Scenario: 查看路由器列表
- **WHEN** 用户访问 `/routers` 页面
- **THEN** 系统显示路由器列表，每页 12 条
- **AND** 显示分页导航控件

### Requirement: 品牌筛选
系统 SHALL 支持按品牌筛选路由器列表。

#### Scenario: 按品牌筛选
- **WHEN** 用户选择品牌下拉框中的某个品牌
- **THEN** 列表只显示该品牌的路由器
- **AND** 显示 "全部" 选项以重置筛选

### Requirement: WiFi 标准筛选
系统 SHALL 支持按 WiFi 标准筛选路由器列表。

#### Scenario: 按 WiFi 标准筛选
- **WHEN** 用户选择 WiFi 标准筛选选项
- **THEN** 列表只显示符合该标准的路由器

### Requirement: 排序功能
系统 SHALL 支持按发布日期、价格区间或型号名称排序。

#### Scenario: 按发布日期排序
- **WHEN** 用户选择按发布日期排序
- **THEN** 列表按发布日期排序，支持升降序切换

#### Scenario: 按价格排序
- **WHEN** 用户选择按价格排序
- **THEN** 列表按价格区间排序，支持升降序切换

### Requirement: 搜索功能
筛选下拉框 SHALL 支持搜索功能，可快速定位选项。

#### Scenario: 搜索品牌
- **WHEN** 用户在品牌下拉框中输入关键词
- **THEN** 下拉框只显示匹配的品牌选项

### Requirement: 卡片操作
每个路由器卡片 SHALL 提供添加对比和快速预览功能。

#### Scenario: 添加到对比
- **WHEN** 用户点击卡片上的"添加对比"按钮
- **THEN** 路由器被添加到对比列表
- **AND** 底部对比栏显示已添加的路由器

#### Scenario: 快速预览
- **WHEN** 用户点击卡片上的"快速预览"按钮
- **THEN** 弹出模态框显示路由器核心参数
