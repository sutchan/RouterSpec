# 用户评价功能规范

## Requirements

### Requirement: 评价数据结构
系统 SHALL 使用统一的数据结构存储用户评价。

#### Scenario: 评价数据格式
- **评价对象**包含：`id`, `routerId`, `rating`, `comment`, `userName`, `date`
- **rating**: 1-5 星评分
- **date**: ISO 日期格式字符串

### Requirement: 评价展示
系统 SHALL 在路由器详情页展示该路由器的所有评价。

#### Scenario: 展示评价列表
- **WHEN** 用户访问路由器详情页
- **THEN** 显示评价列表，包含评分星级、评论内容、用户名称和日期
- **AND** 显示评价数量统计

### Requirement: 提交评价
系统 SHALL 支持用户提交新评价。

#### Scenario: 提交评价
- **WHEN** 用户填写评价表单（用户名、评分、评论）
- **AND** 用户点击提交按钮
- **THEN** 评价数据保存到 LocalStorage
- **AND** 表单重置，显示成功提示

### Requirement: 评价数据持久化
系统 SHALL 将评价数据持久化到 LocalStorage。

#### Scenario: 数据持久化
- **WHEN** 用户提交评价
- **THEN** 数据存储到 LocalStorage，key 格式为 `routerspec_reviews_{routerId}`
- **AND** 刷新页面后评价仍然存在

### Requirement: 评分校验
系统 SHALL 对用户评分进行校验。

#### Scenario: 无效评分处理
- **WHEN** 用户未选择评分即提交
- **THEN** 显示提示信息"请选择评分"
- **AND** 阻止表单提交
