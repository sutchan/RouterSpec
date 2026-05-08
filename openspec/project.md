# 项目文档

**项目名称**: RouterSpec
**版本**: v0.6.0
**描述**: 一个路由器硬件参数查询与对比网站，旨在为用户提供详细的路由器硬件规格信息，支持 83 款路由器（涵盖 15 个品牌）进行横向对比。支持的路由器品牌包括：ASUS、H3C、Honor、Huawei、Linksys、Mercusys、MikroTik、Netgear、Redmi、Ruijie、TP-Link、Tenda、Ubiquiti、Xiaomi、ZTE。

## 核心功能
1. **首页展示**: Hero 区域介绍产品，功能卡片展示三大核心特性，热门路由器推荐展示，支持一键复制推广文案。
2. **路由器列表**: 展示各类路由器，支持按品牌、WiFi标准等筛选，支持按发布日期、价格区间或型号名称排序。
3. **详细参数**: 展示路由器的CPU、内存、闪存、无线芯片、端口配置、天线、协议、尺寸及重量等详细信息。
4. **对比功能**: 支持用户选择最多4款路由器进行参数对比，对比表直观展示各项参数。
5. **用户评价**: 支持用户为路由器打分（1-5星）并撰写评论，评论数据本地存储。
6. **快速预览**: 在列表页提供模态框快速查看路由器核心参数（CPU、内存、WiFi标准、无线速率、端口等）。
7. **搜索功能**: 筛选下拉框支持搜索功能，可快速定位品牌或选项。
8. **对比列表管理**: 通过 ComparisonContext 管理对比列表，数据持久化到 LocalStorage。
9. **使用说明与免责声明**: 提供详细的使用指南和法律免责声明。

## 页面结构
- `app/page.tsx`: 首页，包含 Hero 区域、功能卡片、热门路由器推荐
- `app/routers/page.tsx`: 路由器列表页，支持筛选和排序
- `app/routers/[id]/page.tsx`: 路由器详情页，展示完整规格和用户评价
- `app/compare/page.tsx`: 路由器对比页，多机型同屏对比
- `app/usage/page.tsx`: 使用说明页
- `app/disclaimer/page.tsx`: 免责声明页
- `app/not-found.tsx`: 404 页面

## 核心组件
- `components/header.tsx`: 顶部导航栏，包含品牌Logo、导航菜单和对比按钮
- `components/footer.tsx`: 底部页脚，包含版权信息、快速链接和社交媒体链接
- `components/router-card.tsx`: 路由器卡片组件，支持添加对比和快速预览
- `components/filter-dropdown.tsx`: 筛选下拉框，支持搜索功能
- `components/sort-dropdown.tsx`: 排序下拉框，支持按发布日期、价格、型号排序
- `components/quick-view-modal.tsx`: 快速预览模态框，展示核心参数
- `components/spec-table.tsx`: 规格表格组件，展示路由器详细参数
- `components/reviews.tsx`: 用户评价组件，支持撰写和查看评价
- `components/comparison-bar.tsx`: 底部对比栏组件
- `components/share-button.tsx`: 分享按钮组件，支持复制推广文案

## 数据结构
路由器规格接口 (RouterSpec) 包含以下字段：
- `id`: 唯一标识符
- `brand`: 品牌
- `model`: 型号
- `price_range`: 价格区间
- `release_date`: 发布日期
- `release_year`: 发布年份
- `wifi_standard`: WiFi标准 (WiFi 7 / WiFi 6E / WiFi 6 / WiFi 5)
- `cpu`: 处理器
- `ram`: 内存
- `flash`: 闪存
- `wireless_speed`: 无线速率
- `ports`: 端口配置
- `features`: 特性列表
- `chipset`: 芯片组
- `antennas`: 天线配置
- `protocols`: 支持协议列表
- `dimensions`: 尺寸
- `weight`: 重量

## 技术栈
- **框架**: Next.js 15.4.9 (App Router)
- **样式**: Tailwind CSS 4.1.11
- **图标**: Lucide React 0.553.0
- **数据**: 本地 JSON 数据模拟，支持 83 款路由器数据（可扩展为数据库）
- **存储**: LocalStorage (用于保存用户评论及对比列表)
- **动画**: Motion 12.23.24
- **工具类**: clsx 2.1.1, tailwind-merge 3.3.1, class-variance-authority 0.7.1

## 目录结构
- `app/`: 页面路由
  - `page.tsx`: 首页
  - `routers/`: 路由器列表及详情页
  - `compare/`: 对比页面
- `components/`: UI 组件
  - `header.tsx`: 顶部导航栏
  - `router-card.tsx`: 路由器卡片
  - `filter-dropdown.tsx`: 筛选下拉框
  - `sort-dropdown.tsx`: 排序下拉框
  - `quick-view-modal.tsx`: 快速预览模态框
  - `spec-table.tsx`: 规格展示表格
  - `reviews.tsx`: 用户评价组件
  - `comparison-bar.tsx`: 底部对比栏
- `lib/`: 工具函数与数据源
  - `data.ts`: 路由器数据和类型定义
  - `utils.ts`: 工具函数
- `context/`: 全局状态管理
  - `comparison-context.tsx`: 对比列表状态管理
- `hooks/`: 自定义 Hooks
  - `use-click-outside.ts`: 点击外部检测 Hook
  - `use-mobile.ts`: 移动端检测 Hook
- `openspec/`: 项目文档

## 设计风格
- 采用 "Technical Dashboard / Data Grid" 风格，强调数据的清晰展示与对比。
- 使用 Slate/Zinc 色系，配合 Monospace 字体展示技术参数。
- 支持响应式设计，适配桌面端和移动端。
