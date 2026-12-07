# 用户评价功能规范

## Requirements

### Requirement: 评价数据结构

系统 SHALL 使用统一的数据结构存储用户评价。

#### Scenario: 评价数据格式

- **WHEN** 用户提交一条评价
- **THEN** 评价对象包含 `id`、`routerId`、`rating`、`comment`、`userName`、`date`
- **AND** `rating` 为 1-5 星评分，`date` 为 `YYYY-MM-DD` 格式的本地日期字符串

### Requirement: 评价展示

系统 SHALL 在详情页展示该路由器的本地评价列表。

#### Scenario: 展示评价列表

- **WHEN** 用户访问路由器详情页
- **THEN** 显示本机存储的评价（最多 50 条）
- **AND** 每条评价包含评分星级、评论内容、用户名称和日期

### Requirement: 提交评价

系统 SHALL 支持用户提交新评价。

#### Scenario: 提交评价

- **WHEN** 用户填写用户名与评论并点击提交按钮
- **THEN** 评价数据保存到 LocalStorage
- **AND** 表单重置为默认评分 5 星

### Requirement: 评分默认值

系统 SHALL 将评分控件默认值为 5 星，用户可调整为 1-5 星。

#### Scenario: 未调整评分即提交

- **WHEN** 用户未调整评分控件直接提交
- **THEN** 以 5 星作为该条评价的评分保存

### Requirement: 评价数据持久化

系统 SHALL 将评价数据持久化到 LocalStorage。

#### Scenario: 数据持久化

- **WHEN** 用户提交评价
- **THEN** 数据存储到 `routerspec_reviews_<encodeURIComponent(routerId)>`（截断至 64 字符）
- **AND** 刷新页面后评价仍然存在

### Requirement: 输入边界

系统 SHALL 限制评价输入长度，避免存储污染与界面溢出。

#### Scenario: 超长输入

- **WHEN** 用户名超过 50 字符或评论超过 1000 字符
- **THEN** 表单不提交该条评价
