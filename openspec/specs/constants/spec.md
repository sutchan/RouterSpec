# 应用常量规范

## Requirements

### Requirement: 应用基本信息
系统 SHALL 定义应用基本信息常量。

#### Scenario: 应用名称和版本
- **WHEN** 使用 APP_NAME
- **THEN** 值为 'RouterSpec'
- **WHEN** 使用 APP_VERSION
- **THEN** 值为当前应用版本号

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

### Requirement: 搜索功能常量
系统 SHALL 定义搜索相关常量。

#### Scenario: 防抖延迟
- **WHEN** 使用 SEARCH_DEBOUNCE_MS
- **THEN** 值为 300 毫秒

### Requirement: 响应式断点常量
系统 SHALL 定义响应式断点常量。

#### Scenario: 移动端断点
- **WHEN** 使用 MOBILE_BREAKPOINT
- **THEN** 值为 768 像素

### Requirement: WiFi 标准常量
系统 SHALL 定义支持的 WiFi 标准。

#### Scenario: WiFi 标准列表
- **WHEN** 使用 WIFI_STANDARDS
- **THEN** 返回包含 'WiFi 7', 'WiFi 7 BE', 'WiFi 6E', 'WiFi 6', 'WiFi 6+', 'WiFi 5' 的数组

### Requirement: 品牌常量
系统 SHALL 定义支持的路由器品牌，共 24 个品牌。

#### Scenario: 品牌列表
- **WHEN** 使用 ROUTER_BRANDS
- **THEN** 返回包含所有 24 个支持品牌的数组
- **AND** 品牌包括：ASUS, Aruba, Belkin, D-Link, Eero, Google, H3C, Honor, Huawei, Linksys, Mercusys, MikroTik, Netcomm, Netgear, Phicomm, Redmi, Ruijie, Synology, TOTOLINK, TP-Link, Tenda, Ubiquiti, Xiaomi, ZTE

### Requirement: 排序常量
系统 SHALL 定义排序选项常量。

#### Scenario: 排序选项
- **WHEN** 使用 SORT_OPTIONS.DATE
- **THEN** 值为 'date'
- **WHEN** 使用 SORT_OPTIONS.PRICE
- **THEN** 值为 'price'
- **WHEN** 使用 SORT_OPTIONS.MODEL
- **THEN** 值为 'model'

#### Scenario: 排序顺序
- **WHEN** 使用 SORT_ORDERS.ASC
- **THEN** 值为 'asc'
- **WHEN** 使用 SORT_ORDERS.DESC
- **THEN** 值为 'desc'
