## ADDED Requirements

### Requirement: 收藏功能
系统 SHALL 支持用户收藏路由器，最多支持收藏 10 款路由器。

#### Scenario: 添加收藏
- **WHEN** 用户点击路由器卡片上的收藏按钮
- **AND** 当前收藏数量小于 10
- **THEN** 路由器被添加到收藏列表
- **AND** 收藏按钮变为已收藏状态

#### Scenario: 收藏列表已满
- **WHEN** 用户尝试添加第 11 款路由器到收藏
- **THEN** 显示提示信息"最多支持收藏 10 款路由器"
- **AND** 路由器不被添加到收藏列表

### Requirement: 取消收藏
系统 SHALL 支持用户取消路由器收藏。

#### Scenario: 取消收藏
- **WHEN** 用户点击已收藏路由器上的收藏按钮
- **THEN** 路由器从收藏列表中移除
- **AND** 收藏按钮变为未收藏状态

### Requirement: 收藏页面
系统 SHALL 提供收藏页面展示用户收藏的路由器。

#### Scenario: 查看收藏页面
- **WHEN** 用户访问 `/favorites` 页面
- **AND** 收藏列表不为空
- **THEN** 显示收藏的路由器列表
- **AND** 支持取消收藏操作

#### Scenario: 收藏页面为空
- **WHEN** 用户访问 `/favorites` 页面
- **AND** 收藏列表为空
- **THEN** 显示提示信息"暂无收藏的路由器"
- **AND** 提供"去浏览路由器"按钮

### Requirement: 收藏数据持久化
系统 SHALL 将收藏列表数据持久化到 LocalStorage。

#### Scenario: 收藏数据持久化
- **WHEN** 用户添加或取消收藏路由器
- **THEN** 数据保存到 LocalStorage，key 为 `favorites`
- **AND** 刷新页面后收藏列表仍然存在
