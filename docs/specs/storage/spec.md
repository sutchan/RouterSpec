# 本地存储规范

## Requirements

### Requirement: 类型安全的存储抽象

系统 SHALL 提供类型安全的存储抽象层。

#### Scenario: 创建存储实例

- **WHEN** 调用 `createStorage(options)`
- **THEN** 返回类型安全的 Storage 实例
- **AND** 实例包含 load、save、remove、has 方法

### Requirement: 存储验证

系统 SHALL 支持存储数据验证。

#### Scenario: 数据验证

- **WHEN** 从存储加载数据
- **THEN** 使用 validator 验证数据格式
- **AND** 验证失败时使用默认值并输出警告

### Requirement: 预配置存储实例

系统 SHALL 提供预配置的存储实例。

#### Scenario: 对比列表存储

- **WHEN** 使用 comparisonStorage
- **THEN** 存储键为 'routerspec_comparison_routers'
- **AND** 默认值为空数组
- **AND** 验证器确保值为字符串数组

#### Scenario: 语言设置存储

- **WHEN** 使用 localeStorage
- **THEN** 存储键为 'routerspec_locale'
- **AND** 默认值为 'zh'
- **AND** 验证器确保值为 'zh'、'zh-Hant' 或 'en'

#### Scenario: 应用设置存储

- **WHEN** 使用 settingsStorage
- **THEN** 存储键为 'routerspec_settings'
- **AND** 默认值为主图开关开启、排序 date、每页 12、紧凑密度与减少动画关闭
- **AND** 验证器确保各字段类型与枚举合法（isValidSettings）

#### Scenario: 主题设置存储

- **WHEN** 使用 themeStorage
- **THEN** 存储键为 'routerspec_theme'
- **AND** 默认值为 'dark'
- **AND** 验证器确保值为 'dark' 或 'light'

### Requirement: 匿名互动标识

系统 SHALL 在浏览器本地保存匿名互动标识。

#### Scenario: 读取或生成 viewerId

- **WHEN** 详情页首次加载评价区
- **THEN** `getOrCreateViewerId()` 读取 `routerspec_viewer_id`
- **AND** 值缺失或格式非法时生成 16–64 位 URL 安全随机标识并写回
- **AND** 标识只用于服务端哈希去重，评价与点赞正文保存到 Vercel Blob

> 旧的 `createReviewsStorage` / `routerspec_reviews_*` 已移除；升级后旧本地评价不再展示，也不会自动上传。

### Requirement: 服务端安全处理

系统 SHALL 在服务端（window 未定义）时安全处理。

#### Scenario: 服务端环境

- **WHEN** 在服务端调用存储方法
- **THEN** load 返回默认值
- **AND** save 和 remove 返回 false
- **AND** 不会抛出错误

### Requirement: 错误处理

系统 SHALL 优雅处理存储错误。

#### Scenario: 存储错误

- **WHEN** 存储操作失败
- **THEN** 错误输出到 console.error
- **AND** load 返回默认值
- **AND** save 和 remove 返回 false
