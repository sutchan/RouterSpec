# 使用说明页面规范

## Requirements

### Requirement: 页面元数据

系统 SHALL 为使用说明页面提供正确的元数据。

#### Scenario: 页面标题和描述

- **WHEN** 用户访问 /usage 页面
- **THEN** 页面标题为「使用说明 - 路由器硬件参数查询与对比」
- **AND** 页面描述为「了解如何使用 RouterSpec 进行路由器查询和对比，包括浏览列表、添加对比、查看对比结果等功能。」

### Requirement: 使用说明内容

系统 SHALL 显示使用说明内容。

#### Scenario: 显示使用指南

- **WHEN** 用户访问使用说明页面
- **THEN** 显示完整的使用指南内容
- **AND** 内容使用多语言翻译支持
