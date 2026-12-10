# 路由器详情功能规范

## Requirements

### Requirement: 路由器详情展示

系统 SHALL 在路由器详情页展示完整的硬件参数信息。

#### Scenario: 查看路由器详情

- **WHEN** 用户访问 `/routers/[id]` 页面
- **THEN** 显示路由器的完整规格信息
- **AND** 包含品牌、型号、价格区间、发布日期等基本信息
- **AND** 包含 CPU、内存、闪存、芯片组等详细参数

#### Scenario: 详情主图来源

- **WHEN** 机型 id 命中官网图映射且「商品型号主图」开启
- **THEN** 详情页显示 1:1 白底官网机型图
- **AND** 未命中映射时回退品牌 Logo，关闭「商品型号主图」时显示中性占位图

### Requirement: 构建期预渲染

系统 SHALL 在构建期预渲染全部已知机型详情页，未知 id 返回真实 404。

#### Scenario: 访问已知机型

- **WHEN** 构建执行 `generateStaticParams()`
- **THEN** 为 `data/routers.json` 中全部 id 生成静态详情页

#### Scenario: 访问未知机型

- **WHEN** 用户访问未登记的 `/routers/<id>`
- **THEN** 因 `dynamicParams = false` 返回 404 页面与 HTTP 404 状态码

### Requirement: 用户评价展示

系统 SHALL 在详情页展示服务端共享的点赞、平均评分与评价列表。

#### Scenario: 查看评价

- **WHEN** 用户访问路由器详情页
- **THEN** 显示点赞数、平均评分与评价列表（每机型最多 50 条）
- **AND** 显示评分星级、评论内容、用户名称、日期与本人评价标记
- **AND** 加载失败时显示重试入口

### Requirement: 提交评价

系统 SHALL 支持用户为路由器提交评价（1-5 星）和评论。

#### Scenario: 提交新评价

- **WHEN** 用户填写评价表单并提交
- **THEN** 评价经同源 API 写入 Vercel Blob，并立即更新页面列表与平均分
- **AND** 同一浏览器对同一机型只允许一条评价，删除后可重新提交

### Requirement: 详情页对比入口

系统 SHALL 提供从详情页进入对比页的入口。

#### Scenario: 从详情页进入对比页

- **WHEN** 用户点击"添加到对比"按钮
- **THEN** 页面跳转到 `/compare`
- **AND** 对比页显示此前已添加的路由器

### Requirement: 分享功能

系统 SHALL 提供分享路由器信息的功能。

#### Scenario: 复制分享链接

- **WHEN** 用户点击分享按钮
- **THEN** 当前页面链接被复制到剪贴板
- **AND** 显示复制成功提示
