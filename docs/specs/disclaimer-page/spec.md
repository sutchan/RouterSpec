# 免责声明页面规范

## Requirements

### Requirement: 页面元数据

系统 SHALL 为免责声明页面提供正确的元数据。

#### Scenario: 页面标题和描述

- **WHEN** 用户访问 /disclaimer 页面
- **THEN** 页面标题为「免责声明 - 路由器硬件参数查询与对比」
- **AND** 页面描述为「RouterSpec 网站免责声明，包括信息准确性、第三方产品、网站使用条款和外部链接说明。」

### Requirement: 免责声明内容

系统 SHALL 显示免责声明内容。

#### Scenario: 显示免责声明

- **WHEN** 用户访问免责声明页面
- **THEN** 显示完整的免责声明内容
- **AND** 内容使用多语言翻译支持
