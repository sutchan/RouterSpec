# 路由器对比功能规范

## Requirements

### Requirement: 对比列表管理

系统 SHALL 支持用户管理路由器对比列表，最多支持 4 款路由器。

#### Scenario: 添加路由器到对比

- **WHEN** 用户点击"添加对比"按钮
- **AND** 当前对比数量小于 4
- **THEN** 路由器被添加到对比列表

#### Scenario: 对比列表已满

- **WHEN** 用户尝试添加第 5 款路由器
- **THEN** 显示提示信息"最多支持对比 4 款路由器"

### Requirement: 对比页面展示

系统 SHALL 在对比页面以表格形式展示多款路由器的参数对比。

#### Scenario: 查看对比页面

- **WHEN** 用户访问 `/compare` 页面
- **AND** 对比列表不为空
- **THEN** 显示对比表格，每行显示一个参数，每列显示一个路由器

#### Scenario: 对比列表为空

- **WHEN** 用户访问 `/compare` 页面
- **AND** 对比列表为空
- **THEN** 显示提示信息和"去浏览路由器"按钮

### Requirement: 移除对比项

系统 SHALL 支持从对比列表中移除单个路由器。

#### Scenario: 移除单个路由器

- **WHEN** 用户点击对比项上的移除按钮
- **THEN** 该路由器从对比列表中移除

### Requirement: 清空对比列表

系统 SHALL 支持一键清空对比列表。

#### Scenario: 清空对比

- **WHEN** 用户点击"清空对比"按钮
- **THEN** 对比列表被清空
- **AND** 页面显示空状态

### Requirement: 对比数据持久化

系统 SHALL 将对比列表数据持久化到 LocalStorage。

#### Scenario: 刷新页面后对比列表保留

- **WHEN** 用户添加路由器到对比列表后刷新页面
- **THEN** 对比列表仍然显示已添加的路由器
