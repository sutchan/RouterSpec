# 用户评价功能规范

> 版本：`0.13.48`　|　同步日期：`2026-12-10`

## Requirements

### Requirement: 社区互动数据

系统 SHALL 在详情页展示服务端共享的点赞数、平均评分与评价列表。

#### Scenario: 展示互动数据

- **WHEN** 用户访问路由器详情页
- **THEN** 客户端请求 `GET /api/routers/{id}/engagement?viewerId=...`
- **AND** 显示点赞数、平均评分、评价条数、评价列表与本人评价标记
- **AND** 读取失败时显示错误提示与重试按钮

### Requirement: 评价数据结构

系统 SHALL 使用统一的数据结构保存评价。

#### Scenario: 评价数据格式

- **WHEN** 用户提交一条评价
- **THEN** 服务端生成 `id`（UUID），并保存 `routerId`、`rating`、`comment`、`userName`、`date`、`createdAt`
- **AND** `rating` 为 1–5 整数，`date` 为 `YYYY-MM-DD`，`createdAt` 为 ISO 时间戳

### Requirement: 匿名身份与去重

系统 SHALL 使用浏览器匿名标识限制重复互动，不要求账号。

#### Scenario: 同一浏览器重复操作

- **WHEN** 同一浏览器对同一机型重复点赞
- **THEN** 只计一次点赞，可再次点击取消
- **WHEN** 同一浏览器对同一机型重复提交评价
- **THEN** 服务端返回 `409 already_reviewed`，不新增评价

#### Scenario: 标识哈希

- **WHEN** 服务端保存匿名标识
- **THEN** 只保存 `sha256("routerspec:engagement:{routerId}:{viewerId}")` 前 32 位十六进制
- **AND** 原始 `viewerId` 不落库

### Requirement: 提交评价

系统 SHALL 支持用户提交新评价。

#### Scenario: 提交评价

- **WHEN** 用户填写昵称、选择 1–5 星并填写评论后提交
- **THEN** 客户端调用 `POST /api/routers/{id}/reviews`
- **AND** 成功后更新列表、平均分与本人评价状态，表单重置为默认 5 星
- **AND** 失败时保留输入并显示对应错误文案

### Requirement: 删除本人评价

系统 SHALL 允许用户删除自己发布的评价。

#### Scenario: 删除评价

- **WHEN** 用户点击“删除我的评价”并确认
- **THEN** 客户端调用 `DELETE /api/routers/{id}/reviews`
- **AND** 删除后表单重新出现，可再次提交

### Requirement: 点赞

系统 SHALL 支持点赞与取消点赞。

#### Scenario: 点赞

- **WHEN** 用户点击点赞按钮
- **THEN** 客户端先乐观更新计数，再调用 `POST /api/routers/{id}/like`
- **AND** 失败时回滚计数并提示

### Requirement: 输入边界

系统 SHALL 限制评价输入长度与内容。

#### Scenario: 超长或非法输入

- **WHEN** 昵称超过 50 字符、评论超过 1000 字符或评分不在 1–5
- **THEN** 服务端返回 `400 invalid_request`
- **AND** 请求体超过约 4 KB 时返回 `413 payload_too_large`

### Requirement: 数据持久化

系统 SHALL 将互动数据持久化到 Vercel Blob。

#### Scenario: 数据持久化

- **WHEN** 用户点赞或提交评价
- **THEN** 服务端写入 `router-engagement/v1/{namespace}/{routerId}/likes.json` 或 `reviews.json`
- **AND** 刷新页面或更换浏览器后可读取同一份服务端数据
- **AND** 每个机型最多保留 50 条评价，超出丢弃最旧记录

### Requirement: 并发与限流

系统 SHALL 保护写入一致性并限制滥用。

#### Scenario: 并发写入

- **WHEN** 两个请求同时修改同一文档
- **THEN** 使用 ETag `ifMatch` 乐观并发，冲突最多重试 4 次

#### Scenario: 频繁请求

- **WHEN** 同一 IP 对同一机型短时间大量写入
- **THEN** 点赞超过 30 次/分或评价超过 6 次/10 分返回 `429 rate_limited`
- **AND** 该限流为单实例进程内保护，不作为强一致安全边界
