# 搜索功能规范

## Requirements

### Requirement: 主搜索框搜索

系统 SHALL 在列表页主搜索框提供按关键词搜索型号与品牌的能力。

#### Scenario: 按关键词搜索

- **WHEN** 用户在主搜索框输入关键词
- **THEN** 列表按 `name` / `model` / `brand_zh` / `brand` 进行大小写不敏感的匹配
- **AND** 品牌与 WiFi 标准筛选按精确匹配叠加生效

### Requirement: 搜索防抖

系统 SHALL 对搜索输入进行防抖处理，减少不必要的重渲染。

#### Scenario: 搜索防抖

- **WHEN** 用户快速输入搜索关键词
- **THEN** 搜索只在输入停止 300ms 后执行
- **AND** 避免频繁的列表更新

### Requirement: 筛选下拉框

系统 SHALL 提供品牌与 WiFi 标准筛选下拉框；当前实现不提供下拉项内搜索或匹配高亮。

#### Scenario: 选择筛选项

- **WHEN** 用户打开品牌或 WiFi 标准下拉框
- **THEN** 显示可选项与"全部"重置项
- **AND** 移动端使用原生 `select`，桌面端使用 `FilterDropdown`

#### Scenario: 下拉无匹配项

- **WHEN** 可过滤选项中没有匹配项
- **THEN** 桌面端下拉框显示 `No results` 空状态文案

### Requirement: 空搜索结果

系统 SHALL 在搜索或筛选无结果时显示提示信息。

#### Scenario: 无搜索结果

- **WHEN** 搜索或筛选后的路由器列表为空
- **THEN** 显示三语词条 `list.noResults` 与 `list.noResultsHint`
- **AND** 提供"清除筛选"按钮恢复默认列表
