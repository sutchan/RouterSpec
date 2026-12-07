# 应用常量规范

## Requirements

### Requirement: 应用基本信息

系统 SHALL 定义应用基本信息常量。

#### Scenario: 应用名称和版本

- **WHEN** 使用 APP_NAME
- **THEN** 值为 'RouterSpec'
- **WHEN** 读取应用版本
- **THEN** 由 `app/lib/version.ts` 从 `package.json` 的 `version` 生成 `VERSION_LABEL`（`package.json` 为唯一权威源，不维护 `APP_VERSION` 常量副本）

### Requirement: 分页常量

系统 SHALL 定义分页相关常量。

#### Scenario: 页面大小

- **WHEN** 使用 ROUTER_LIST_PAGE_SIZE
- **THEN** 值为 12

### Requirement: 对比功能常量

系统 SHALL 定义对比功能相关常量。

#### Scenario: 最大对比数量

- **WHEN** 使用 MAX_COMPARE_COUNT
- **THEN** 值为 4

### Requirement: 存储键常量

系统 SHALL 定义 LocalStorage 键常量。

#### Scenario: 存储键

- **WHEN** 使用 LOCAL_STORAGE_KEYS.COMPARISON_ROUTERS
- **THEN** 值为 'routerspec_comparison_routers'
- **WHEN** 使用 LOCAL_STORAGE_KEYS.LOCALE
- **THEN** 值为 'routerspec_locale'
- **WHEN** 使用 LOCAL_STORAGE_KEYS.REVIEWS_PREFIX
- **THEN** 值为 'routerspec_reviews_'
- **WHEN** 使用 LOCAL_STORAGE_KEYS.THEME
- **THEN** 值为 'routerspec_theme'
- **WHEN** 使用 LOCAL_STORAGE_KEYS.SETTINGS
- **THEN** 值为 'routerspec_settings'

### Requirement: 搜索功能常量

系统 SHALL 定义搜索相关常量。

#### Scenario: 防抖延迟

- **WHEN** 使用 SEARCH_DEBOUNCE_MS
- **THEN** 值为 300 毫秒

### Requirement: 响应式断点

系统 SHALL 通过 Tailwind 断点类表达响应式布局，不维护 `MOBILE_BREAKPOINT` 常量。

#### Scenario: 断点使用

- **WHEN** 实现响应式布局
- **THEN** 使用 `sm:` / `md:` / `lg:` / `xl:` 等 Tailwind 断点类
- **AND** 列表默认三列、紧凑密度桌面四列的规则由网格类与全局 CSS 共同决定

### Requirement: WiFi 标准筛选项

系统 SHALL 从精简索引数据实算 WiFi 标准筛选项，不维护硬编码常量。

#### Scenario: WiFi 标准列表

- **WHEN** 读取 `app/lib/summaries.ts` 的 `wifiStandards`
- **THEN** 返回索引数据中实际出现的标准，常见新标准置前，其余按中文排序，并保证「无」兜底可用

### Requirement: 品牌列表

系统 SHALL 从精简索引数据实算品牌列表，不维护硬编码常量。

#### Scenario: 品牌列表

- **WHEN** 读取 `app/lib/summaries.ts` 的 `brands`
- **THEN** 返回索引数据中出现的所有品牌，新增品牌无需改代码

### Requirement: 排序类型与默认值

系统 SHALL 通过类型与默认查询对象表达排序选项，不维护 `SORT_OPTIONS` / `SORT_ORDERS` 常量。

#### Scenario: 排序字段与方向

- **WHEN** 使用 `SortOption` 与 `SortOrder` 类型
- **THEN** 字段取值为 `date` / `price` / `model`，方向取值为 `asc` / `desc`
- **AND** `app/lib/router-query.ts` 的 `DEFAULT_QUERY` 提供列表查询默认值
