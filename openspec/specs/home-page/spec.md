# 首页功能规范

## Requirements

### Requirement: Hero 区域展示
系统 SHALL 在首页顶部展示 Hero 区域，介绍产品核心价值。

#### Scenario: 查看首页 Hero
- **WHEN** 用户访问首页 `/`
- **THEN** 显示 Hero 区域，包含标题、副标题和 CTA 按钮
- **AND** 显示"开始探索"按钮，点击跳转到路由器列表页

### Requirement: 功能卡片展示
系统 SHALL 在首页展示三大核心特性卡片。

#### Scenario: 查看功能卡片
- **WHEN** 用户访问首页
- **THEN** 显示三个功能卡片：路由器查询、参数对比、用户评价
- **AND** 每个卡片包含图标、标题和描述

### Requirement: 热门路由器推荐
系统 SHALL 在首页展示热门路由器推荐列表。

#### Scenario: 查看热门推荐
- **WHEN** 用户访问首页
- **THEN** 显示热门路由器推荐区域
- **AND** 展示精选的路由器卡片
- **AND** 提供"查看全部"链接跳转到列表页

### Requirement: 分享功能
系统 SHALL 提供一键复制推广文案的功能。

#### Scenario: 复制推广文案
- **WHEN** 用户点击分享按钮
- **THEN** 推广文案被复制到剪贴板
- **AND** 显示复制成功提示
