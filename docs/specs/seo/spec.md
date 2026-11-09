# SEO 优化规范

## Requirements

### Requirement: Sitemap 生成

系统 SHALL 自动生成 sitemap.xml。

#### Scenario: Sitemap 包含内容

- **WHEN** 访问 /sitemap.xml
- **THEN** 返回包含所有页面的 sitemap
- **AND** 包含首页、路由器列表页、对比页、使用说明页、免责声明页
- **AND** 包含所有路由器详情页

### Requirement: Sitemap 元数据

系统 SHALL 为 sitemap 中的每个页面提供正确的元数据。

#### Scenario: 页面元数据

- **WHEN** 查看 sitemap
- **THEN** 每个页面包含 url、lastModified、changeFrequency、priority
- **AND** 首页 priority 为 1，路由器列表页为 0.9，对比页为 0.8

### Requirement: Schema.org 结构化数据

系统 SHALL 提供 Schema.org 结构化数据。

#### Scenario: Website 结构化数据

- **WHEN** 访问首页
- **THEN** 页面包含 WebSite 类型的 JSON-LD 数据
- **AND** 包含网站名称、描述、URL、搜索功能

#### Scenario: Organization 结构化数据

- **WHEN** 访问页面
- **THEN** 页面包含 Organization 类型的 JSON-LD 数据
- **AND** 包含组织名称、URL、logo

#### Scenario: Product 结构化数据

- **WHEN** 访问路由器详情页
- **THEN** 页面包含 Product 类型的 JSON-LD 数据
- **AND** 包含产品名称、品牌、描述、图片、价格信息

### Requirement: Robots.txt

系统 SHALL 提供 robots.txt 文件。

#### Scenario: Robots 文件

- **WHEN** 访问 /robots.txt
- **THEN** 返回 robots.txt 文件内容

### Requirement: 页面元数据

系统 SHALL 为每个页面提供正确的元数据（title、description）。

#### Scenario: 页面元数据

- **WHEN** 访问任何页面
- **THEN** 页面有正确的 title 标签
- **AND** 页面有正确的 meta description 标签
