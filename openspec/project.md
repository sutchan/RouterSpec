# 项目文档

**项目名称**: RouterSpec
**版本**: v0.6.1
**描述**: 一个路由器硬件参数查询与对比网站，旨在为用户提供详细的路由器硬件规格信息，并支持多款路由器进行横向对比。

## 核心功能
1. **首页展示**: Hero 区域介绍产品，功能卡片展示三大核心特性，热门路由器推荐展示。
2. **路由器列表**: 展示各类路由器，支持按品牌、WiFi标准等筛选，支持按发布日期、价格区间或型号名称排序，支持分页浏览（每页12/24/48个）。
3. **详细参数**: 展示路由器的CPU、内存、闪存、无线芯片、端口配置、天线、协议、尺寸及重量等详细信息。
4. **对比功能**: 支持用户选择最多4款路由器进行参数对比，对比表直观展示各项参数。
5. **用户评价**: 支持用户为路由器打分（1-5星）并撰写评论，评论数据本地存储。
6. **快速预览**: 在列表页提供模态框快速查看路由器核心参数（CPU、内存、WiFi标准、无线速率、端口等）。
7. **搜索功能**: 筛选下拉框支持搜索功能，可快速定位品牌或选项，列表页支持搜索品牌或型号。
8. **对比列表管理**: 通过 ComparisonContext 管理对比列表，数据持久化到 LocalStorage，底部固定对比栏直观展示已选路由器。
9. **国际化 (i18n)**: 支持16种语言切换，包括简体中文、繁体中文、英文、西班牙语、阿拉伯语等。
10. **设置功能**: 支持主题切换（亮色/暗色/自动）、紧凑模式、动画开关、默认排序设置、每页显示数量等。
11. **底部对比栏**: 固定在底部的对比栏，显示已选路由器，支持一键清空和快速进入对比页面。
12. **页脚**: 包含快速链接、使用说明、免责声明等信息。

## 页面结构
- `app/page.tsx`: 首页，包含 Hero 区域、功能卡片、热门路由器推荐
- `app/routers/page.tsx`: 路由器列表页，支持筛选、排序、搜索、分页
- `app/routers/[id]/page.tsx`: 路由器详情页，展示完整规格和用户评价
- `app/compare/page.tsx`: 路由器对比页，多机型同屏对比
- `app/usage/page.tsx`: 使用说明页面
- `app/disclaimer/page.tsx`: 免责声明页面
- `app/settings/page.tsx`: 设置页面

## 核心组件
- `components/header.tsx`: 顶部导航栏，包含品牌Logo、导航菜单、语言切换、对比按钮
- `components/footer.tsx`: 底部页脚，包含项目信息、快速链接、免责声明、使用说明
- `components/router-card.tsx`: 路由器卡片组件，支持添加对比和快速预览
- `components/filter-dropdown.tsx`: 筛选下拉框，支持搜索功能
- `components/sort-dropdown.tsx`: 排序下拉框，支持按发布日期、价格、型号排序
- `components/quick-view-modal.tsx`: 快速预览模态框，展示核心参数
- `components/spec-table.tsx`: 规格表格组件，展示路由器详细参数
- `components/reviews.tsx`: 用户评价组件，支持撰写和查看评价
- `components/comparison-bar.tsx`: 底部对比栏组件
- `components/language-switcher.tsx`: 语言切换组件，支持16种语言
- `components/share-button.tsx`: 分享按钮组件

## 数据结构
路由器规格接口 (RouterSpec) 包含以下字段：
- `id`: 唯一标识符
- `brand`: 品牌
- `model`: 型号
- `image`: 图片路径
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

## 上下文 (Context)
- `context/comparison-context.tsx`: 对比列表状态管理，支持添加、移除、清空对比路由器，数据持久化到 LocalStorage
- `context/i18n-context.tsx`: 国际化上下文，提供语言切换和翻译函数，支持16种语言
- `context/settings-context.tsx`: 设置上下文，管理主题、排序、显示等用户偏好设置，数据持久化到 LocalStorage

## 自定义 Hooks
- `hooks/use-click-outside.ts`: 点击外部检测 Hook，用于关闭下拉菜单和模态框
- `hooks/use-mobile.ts`: 移动端检测 Hook，判断当前设备是否为移动端
- `hooks/useShare.ts`: 分享功能 Hook

## 工具函数
- `lib/utils.ts`: 工具函数，包含 `cn()` 函数用于合并 Tailwind CSS 类名

## 国际化 (i18n)
支持16种语言：
- ar: العربية (阿拉伯语)
- cs: Čeština (捷克语)
- en: English (英语)
- es: Español (西班牙语)
- hi: हिंदी (印地语)
- id: Bahasa Indonesia (印度尼西亚语)
- it: Italiano (意大利语)
- nl: Nederlands (荷兰语)
- pl: Polski (波兰语)
- sv: Svenska (瑞典语)
- th: ไทย (泰语)
- tr: Türkçe (土耳其语)
- ru: Русский (俄语)
- vi: Tiếng Việt (越南语)
- zh-cn: 简体中文
- zh-tw: 繁體中文

## 技术栈
- **框架**: Next.js 15.4.9 (App Router)
- **样式**: Tailwind CSS 4.1.11
- **图标**: Lucide React 0.553.0
- **数据**: 本地 JSON 数据模拟 (可扩展为数据库)
- **存储**: LocalStorage (用于保存用户评论、对比列表、设置、语言偏好)
- **动画**: Motion 12.23.24
- **工具类**: clsx 2.1.1, tailwind-merge 3.3.1, class-variance-authority 0.7.1
- **类型**: TypeScript 5.9.3
- **代码质量**: ESLint 9.39.1, eslint-config-next 16.0.8

## 目录结构
- `app/`: 页面路由和核心代码
  - `page.tsx`: 首页
  - `layout.tsx`: 根布局
  - `globals.css`: 全局样式
  - `routers/`: 路由器列表及详情页
  - `compare/`: 对比页面
  - `usage/`: 使用说明页面
  - `disclaimer/`: 免责声明页面
  - `settings/`: 设置页面
  - `components/`: UI 组件
    - `header.tsx`: 顶部导航栏
    - `footer.tsx`: 底部页脚
    - `router-card.tsx`: 路由器卡片
    - `filter-dropdown.tsx`: 筛选下拉框
    - `sort-dropdown.tsx`: 排序下拉框
    - `quick-view-modal.tsx`: 快速预览模态框
    - `spec-table.tsx`: 规格展示表格
    - `reviews.tsx`: 用户评价组件
    - `comparison-bar.tsx`: 底部对比栏
    - `language-switcher.tsx`: 语言切换组件
    - `share-button.tsx`: 分享按钮组件
  - `lib/`: 工具函数与数据源
    - `data.ts`: 路由器数据和类型定义
    - `utils.ts`: 工具函数
  - `context/`: 全局状态管理
    - `comparison-context.tsx`: 对比列表状态管理
    - `i18n-context.tsx`: 国际化上下文
    - `settings-context.tsx`: 设置上下文
  - `hooks/`: 自定义 Hooks
    - `use-click-outside.ts`: 点击外部检测 Hook
    - `use-mobile.ts`: 移动端检测 Hook
    - `useShare.ts`: 分享功能 Hook
  - `i18n/`: 国际化配置和翻译文件
    - `config.ts`: 国际化配置
    - `messages/`: 翻译文件目录（16种语言）
- `public/`: 静态资源
  - `logo.svg`: 项目Logo
  - `routers/`: 路由器图片目录
- `openspec/`: 项目文档
- `dist/`: 构建产物
- `build/`: 多平台构建源代码
- `test/`: 临时调试脚本

## 设计风格
- 采用 "Technical Dashboard / Data Grid" 风格，强调数据的清晰展示与对比。
- 使用 Slate/Zinc 色系，配合 Monospace 字体展示技术参数。
- 支持响应式设计，适配桌面端和移动端。
- 暗色主题为默认，支持亮色/暗色/自动主题切换。
- 平滑的动画和交互动画，可通过设置关闭。

## 版本历史
- v0.5.3: 添加设置功能、语言切换、页脚、使用说明、免责声明
- v0.5.2: 完善底部对比栏、用户评价、快速预览
- v0.5.1: 实现对比功能、筛选排序、分页
- v0.5.0: 重构项目结构，迁移到 app 目录
- v0.4.0: 添加用户评价功能
- v0.3.0: 基础功能完成，路由器列表、详情页、对比功能
- v0.2.0: 项目框架搭建
- v0.1.0: 项目初始化
