# RouterSpec - OpenSpec 项目约定

## 项目概述

**项目名称**: RouterSpec
**版本**: v0.13.24
**描述**: 一个路由器硬件参数查询与对比网站，支持多品牌路由器进行横向对比（机型与品牌数量见 `public/data/routers.json`，由 `lib/data.ts` 动态计算）。

## 设计风格（Apple 风格）

### 核心原则

- **极简主义**：减少视觉噪音，大图展示、充足留白、清晰视觉层次
- **磨砂玻璃效果**：导航栏、对比栏、弹窗等使用 `backdrop-blur-xl` 实现 Apple 风格磨砂玻璃质感
- **品牌色系**：使用 `brand-50` ~ `brand-900`（基于 #059669）作为主色调，配合 `gradient-text` 渐变文字
- **大字号排版**：Hero 区域使用 `text-4xl` ~ `text-7xl` 大字号标题，配合 `tracking-tight` 紧凑字间距
- **充足留白**：Hero 区域上下内边距 `py-20` ~ `py-36`，Section 间距 `py-16` ~ `py-20`
- **渐进式动画**：使用 `slideUp`、`fadeIn`、`scaleIn` 三种基础动画，配合 `stagger-1` ~ `stagger-6` 延迟类实现渐进式入场
- **圆角卡片**：统一使用 `rounded-2xl`（小屏幕）/ `rounded-xl`（数据卡片），营造柔和视觉感受
- **渐变圆形装饰**：404 页面、空状态页面使用 `blur-2xl` 渐变圆形作为背景装饰
- **点阵水印**：页面背景使用 CSS `radial-gradient` 实现点阵图案，提升质感
- **圆角按钮**：CTA 按钮统一使用 `rounded-full` 全圆角设计

### 动画规范

```css
/* 三种基础动画 */
--animate-slide-up: slideUp 0.5s ease-out forwards;
--animate-fade-in: fadeIn 0.3s ease-out forwards;
--animate-scale-in: scaleIn 0.2s ease-out forwards;

/* Stagger 延迟 */
.stagger-1 {
  animation-delay: 0.05s;
}
.stagger-2 {
  animation-delay: 0.1s;
}
.stagger-3 {
  animation-delay: 0.15s;
}
.stagger-4 {
  animation-delay: 0.2s;
}
.stagger-5 {
  animation-delay: 0.25s;
}
.stagger-6 {
  animation-delay: 0.3s;
}
```

### 组件设计模式

- **Header**：磨砂玻璃（`backdrop-blur-xl bg-white/80`），渐变 Logo 图标（`rounded-lg bg-gradient-to-br from-brand-500 to-brand-600`），Nav 激活状态使用 `nav-link::after` 底部线条动画
- **Card**：悬停效果 `card-hover`（`translateY(-2px) + shadow`），`rounded-2xl` 圆角，品牌色渐变图片背景
- **Button**：主 CTA 使用 `rounded-full bg-brand-600`，次要按钮使用 `rounded-full border` 边框样式
- **Nav Link**：`nav-link` 类实现底部激活线条从 0% 到 100% 宽度动画
- **Footer**：品牌渐变 Logo、更粗标题、四列布局、底部分割线

## 系统架构

### 技术架构

```
┌─────────────────────────────────────────────────────────┐
│                        前端层                            │
│  ┌───────────────────────────────────────────────────┐ │
│  │  React 组件层                                      │ │
│  │  - 页面组件 (Home, RouterList, Detail, Compare)    │ │
│  │  - UI 组件 (Header, Footer, RouterCard, etc.)      │ │
│  │  - 模态框与提示组件                                 │ │
│  └───────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │  上下文管理层                                      │ │
│  │  - ThemeContext (主题管理)                          │ │
│  │  - TranslationContext (国际化)                     │ │
│  │  - ComparisonContext (对比列表)                    │ │
│  │  - ToastContext (消息提示)                         │ │
│  └───────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────┐ │
│  │  工具与数据层                                      │ │
│  │  - 数据管理 (lib/data.ts)                          │ │
│  │  - 工具函数 (lib/utils.ts)                         │ │
│  │  - 存储抽象 (lib/storage.ts)                       │ │
│  │  - 类型定义 (lib/types/router.ts)                  │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                   Next.js 框架层                         │
│  - App Router 路由系统                                   │
│  - 服务器端渲染 (SSR)                                    │
│  - 静态资源优化                                          │
│  - 元数据管理                                            │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                       数据层                             │
│  - 本地 JSON 数据 (public/data/routers.json)             │
│  - LocalStorage 持久化                                   │
└─────────────────────────────────────────────────────────┘
```

### 目录架构说明

```
/workspace/
├── app/                          # Next.js App Router 页面
│   ├── page.tsx                 # 首页入口 (Apple 风格 Hero)
│   ├── layout.tsx               # 全局布局，包含所有 Context Provider
│   ├── not-found.tsx            # 404 错误页面 (渐变圆形设计)
│   ├── globals.css              # 全局样式与 Tailwind 配置 (Apple 风格)
│   ├── sitemap.ts               # SEO 站点地图
│   ├── robots.ts                # SEO 爬虫规则
│   ├── routers/                 # 路由器相关页面
│   │   ├── page.tsx            # 列表页
│   │   ├── [id]/page.tsx       # 详情页
│   ├── compare/page.tsx         # 对比页面
│   ├── usage/page.tsx           # 使用说明
│   └── disclaimer/page.tsx      # 免责声明
├── components/                  # 可复用组件
│   ├── ui/                      # shadcn/ui 基础组件库
│   ├── header.tsx               # 顶部导航栏 (磨砂玻璃)
│   ├── footer.tsx               # 底部页脚 (品牌 Logo)
│   ├── router-card.tsx          # 路由器卡片 (品牌色)
│   ├── router-grid.tsx          # 路由器网格布局
│   ├── search-filters.tsx       # 搜索筛选组件
│   ├── spec-table.tsx           # 规格表组件
│   ├── reviews.tsx              # 用户评价组件
│   ├── comparison-bar.tsx       # 底部对比栏 (磨砂玻璃)
│   ├── quick-view-modal.tsx     # 快速预览模态框
│   ├── toast.tsx                # Toast 消息组件
│   ├── error-boundary.tsx       # 错误边界组件
│   └── ... (其他 UI 组件)
├── openspec/                    # OpenSpec 规范文档
│   ├── project.md               # 项目约定（本文件）
│   ├── specs/                   # 功能规范
│   └── changes/                 # 变更提案
├── public/                      # 静态资源
    ├── data/routers.json        # 路由器数据源
    ├── images/                  # 图片资源
    └── logo.svg                 # Logo
```

## 开发约定

### 代码规范

1. **组件命名**: 使用 PascalCase 命名 React 组件
2. **文件命名**: 使用 kebab-case 命名文件
3. **类型优先**: 所有组件和函数使用 TypeScript 类型定义
4. **样式方案**: 使用 Tailwind CSS 进行样式开发，遵循 Apple 风格设计原则
5. **状态管理**: 全局状态使用 Context，局部状态使用 useState

### 核心概念

1. **国际化**: 所有用户可见文本使用 t() 函数从 translations 读取
2. **主题切换**: 支持深色/浅色主题，存储在 localStorage
3. **对比功能**: 支持最多 4 款路由器对比，状态持久化
4. **错误处理**: 使用 ErrorBoundary 捕获渲染错误

### 性能优化策略

1. 使用 React.memo() 优化重渲染
2. 使用 useMemo 缓存计算结果
3. 搜索使用防抖处理
4. 图片使用合适尺寸和格式

## 核心功能

- 路由器列表浏览和搜索
- 详细参数展示（含结构化数值字段：内存/速率/端口/天线/尺寸/重量）
- 多机型对比（最多 4 款，差异高亮）
- 用户评价系统（1-5 星，LocalStorage 持久化）
- 快速预览功能
- 筛选和排序
- 多语言支持（中文/英文）
- 分享（生成含对比选择的链接，自动附带站点地址）
- 应用设置（「商品型号主图」开关，持久化至 LocalStorage）

## 目录结构

```
/workspace/
├── app/                          # Next.js App Router 页面
│   ├── page.tsx                  # 首页 (Apple 风格 Hero)
│   ├── layout.tsx                # 根布局
│   ├── not-found.tsx             # 404 页面 (渐变圆形)
│   ├── globals.css               # 全局样式 (Apple 风格动画)
│   ├── sitemap.ts                # Sitemap 生成
│   ├── robots.ts                 # Robots.txt
│   ├── routers/                  # 路由器相关页面
│   │   ├── page.tsx             # 路由器列表页
│   │   └── [id]/page.tsx        # 路由器详情页
│   ├── compare/page.tsx          # 对比页面
│   ├── usage/                    # 使用说明页
│   │   ├── page.tsx
│   │   └── usage-content.tsx
│   └── disclaimer/               # 免责声明页
│       ├── page.tsx
│       └── disclaimer-content.tsx
├── components/                   # React 组件
│   ├── ui/                       # shadcn/ui 基础组件库 (Button/Card/Badge/Input/Dialog/DropdownMenu/Separator/Skeleton/Tooltip)
│   ├── header.tsx                # 顶部导航栏 (磨砂玻璃)
│   ├── footer.tsx                # 底部页脚 (品牌 Logo)
│   ├── router-card.tsx           # 路由器卡片 (品牌色)
│   ├── filter-dropdown.tsx        # 筛选下拉框
│   ├── sort-dropdown.tsx         # 排序下拉框
│   ├── quick-view-modal.tsx       # 快速预览模态框
│   ├── spec-table.tsx            # 规格展示表格
│   ├── reviews.tsx               # 用户评价组件
│   ├── comparison-bar.tsx        # 底部对比栏 (磨砂玻璃)
│   ├── share-button.tsx          # 分享按钮
│   ├── language-switcher.tsx     # 语言切换
│   ├── theme-switcher.tsx        # 主题切换
│   ├── toast.tsx                 # Toast 消息提示
│   ├── error-boundary.tsx        # 错误边界
│   └── json-ld.tsx               # Schema.org 结构化数据
├── app/                          # Next.js App Router 根目录
│   ├── context/                  # React Context（位于 app/ 下）
│   │   ├── comparison-context.tsx   # 对比列表状态管理
│   │   ├── translation-context.tsx   # 国际化状态管理
│   │   ├── theme-context.tsx         # 主题状态管理
│   │   └── toast-context.tsx         # Toast 消息管理
│   ├── hooks/                    # 自定义 Hooks（位于 app/ 下）
│   │   ├── use-click-outside.ts      # 点击外部检测 Hook
│   │   └── use-share.ts              # 分享功能 Hook
│   ├── lib/                      # 工具函数与数据（位于 app/ 下）
│   │   ├── data.ts               # 路由器数据
│   │   ├── utils.ts              # 工具函数 (cn)
│   │   ├── parse-price.ts        # 价格区间解析
│   │   ├── translations.ts       # 翻译 barrel（聚合 en/zh-CN）
│   │   ├── i18n/                 # 国际化语言包
│   │   │   ├── en.ts
│   │   │   ├── zh-CN.ts
│   │   │   └── types.ts
│   │   ├── types/                # TypeScript 类型定义
│   │   │   └── router.ts
│   │   ├── constants.ts          # 应用常量
│   │   └── storage.ts            # LocalStorage 抽象
├── openspec/                     # 项目规范文档
│   ├── project.md                # 项目约定
│   ├── AGENTS.md                 # AI 助手说明
│   ├── coverage-analysis.md      # 规范覆盖分析
│   └── specs/                    # 功能规范
│       ├── router-list/
│       ├── router-detail/
│       ├── comparison/
│       ├── home-page/
│       ├── footer/
│       ├── i18n/
│       ├── navigation/
│       ├── reviews/
│       ├── search/
│       ├── theme/
│       ├── toast/
│       ├── error-boundary/
│       ├── usage-page/
│       ├── disclaimer-page/
│       ├── not-found/
│       ├── seo/
│       ├── storage/
│       └── constants/
├── public/                       # 静态资源
│   ├── data/routers.json         # 路由器数据
│   ├── images/                   # 图片资源
│   └── logo.svg                  # Logo
├── package.json                  # 依赖配置
├── tsconfig.json                 # TypeScript 配置
├── next.config.ts                # Next.js 配置
├── postcss.config.mjs            # PostCSS 配置
└── eslint.config.mjs             # ESLint 配置
```

## 状态管理

### ComparisonContext

管理路由器对比列表，支持以下操作：

- `selectedRouters`: string[] - 已选中的路由器 ID 列表
- `addRouter(id: string)` - 添加路由器到对比列表
- `removeRouter(id: string)` - 从对比列表移除
- `clearComparison()` - 清空对比列表
- `isInComparison(id: string)` - 检查是否已选中
- 数据持久化到 LocalStorage (key: `routerspec_comparison_routers`)

### TranslationContext

管理应用语言状态：

- `locale`: 'zh' | 'zh-Hant' | 'en' - 当前语言
- `setLocale(locale)` - 切换语言
- `t(key)` - 翻译函数
- `interpolate(str, values)` - 字符串插值
- 数据持久化到 LocalStorage (key: `routerspec_locale`)

### ThemeContext

管理应用主题状态：

- `theme`: 'dark' | 'light' - 当前主题
- `setTheme(theme)` - 设置主题
- `toggleTheme()` - 切换主题
- 数据持久化到 LocalStorage (key: `routerspec_theme`)

### ToastContext

管理 Toast 消息提示：

- `toasts`: Toast[] - 当前显示的 Toast 列表
- `showToast(message, type)` - 显示 Toast 消息
- `removeToast(id)` - 移除 Toast 消息

## 用户评价系统

- 评价数据结构：`{ id, routerId, rating, comment, userName, date }`
- 评分范围：1-5 星
- 数据存储：LocalStorage (key: `reviews_{routerId}`)
- 支持加载历史评价和提交新评价

## 路由器数据模型

- 类型定义见 `app/lib/types/router.ts` 的 `RouterSpec` 接口，单条记录核心字段：
  - `id` / `brand` / `brand_zh` / `model` / `name` — 标识与品牌（中英文）
  - `price_range` / `release_date` / `release_year` — 价格区间与发布信息
  - `wifi_standard: WifiStandard`（`'WiFi 7' | 'WiFi 6E' | 'WiFi 6' | 'WiFi 5' | '无'`）
  - `cpu` / `ram` / `flash` / `wireless_speed` / `ports` / `chipset` / `antennas` / `protocols` — 硬件参数（文本字段，UI 直接展示）
  - `features: string[]` — 特性标签（经同义词归一，如 `Gaming`/`Mesh`/`Security`/`VPN` 等）
  - `dimensions` / `weight` / `image` / `description` / `product_url` — 外观与展示信息
  - `status: RouterStatus`（`'active' | 'discontinued'`）— 在售状态，`release_year < 2020` 判定为 `discontinued`
  - 结构化数值字段（v0.13.16 新增，可选，由 `scripts/struct-fields.cjs` 从上述文本解析，供筛选/排序/对比使用，原文本字段保留）：
    - `ram_mb?: number` — 内存（GB→MB）
    - `wireless_speed_mbps?: number` — 无线合计速率（解析 `BE/AXE/AX/AC` 前缀数字；无 Wi-Fi 机型留空）
    - `port_specs?: PortSpec[]` — `PortSpec = { count: number; speed: string; type: 'WAN'|'LAN'|'WAN/LAN'|'USB'|'SFP'|'Console' }`
    - `antennas_count?: number` — 天线数（内置/无天线机型留空）
    - `dimensions_mm?: [number, number, number]` — 三维尺寸（mm）
    - `weight_g?: number` — 重量（kg→g）
- 数据源：`public/data/routers.json`，数量与品牌由 `app/lib/data.ts` 动态计算（单一数据源，文档禁止硬编码数量）。

### 工程脚本

- `scripts/update-version.js <new-version> [repo-root]`：参数化升级最小版本号，覆盖 app 源码头注释、`package.json`、`APP_VERSION`、README/README_EN 徽章与版本段、`openspec/project.md`、prototype 三件套。

## 设计风格（Apple 风格设计系统）

### 色彩系统

- **品牌主色**: `brand-500` (#10b981) 用于 CTA、激活状态
- **品牌渐变**: `from-brand-500 to-brand-600` 用于 Logo、标题装饰
- **渐变文字**: `gradient-text` 工具类（135deg 渐变）
- **背景层次**: `bg-zinc-50` (浅层)、`bg-white` (卡片)、`bg-brand-50` (品牌区域)
- **深色模式**: `bg-zinc-950` (背景)、`bg-zinc-900` (卡片)、`bg-brand-900/30` (品牌区域)

### 动画系统

- **slideUp**: 从下往上滑入 + 淡入（Hero、主要内容）
- **fadeIn**: 仅淡入（次要内容）
- **scaleIn**: 缩放 + 淡入（弹窗、模态框）
- **stagger 延迟**: 0.05s 递增延迟，最多 6 级

### 磨砂玻璃效果

- **轻量**: `bg-white/80 backdrop-blur-xl` (导航栏初始)
- **标准**: `bg-white/95 backdrop-blur-xl` (导航栏滚动、弹窗)
- **强力**: `bg-white/95 backdrop-blur-xl shadow-2xl` (底部对比栏)

### 组件规范

- **Header**: 磨砂玻璃、渐变 Logo 图标、Nav 激活底部线条动画、移动端汉堡菜单
- **Hero**: 全宽背景、点阵水印、渐变装饰环、大标题、充足留白
- **Card**: 品牌色图片背景、`rounded-2xl`、悬停效果、CTA 按钮
- **Button**: `rounded-full`、主 CTA `bg-brand-600`、次要 `border` 边框
- **Footer**: 品牌渐变 Logo、四列布局、底部版本标识

## 已实施优化

### 代码组织

1. **常量提取**: 创建 [lib/constants.ts](file:///workspace/lib/constants.ts)，统一管理魔法数字
2. **类型定义**: 创建 [lib/types/router.ts](file:///workspace/lib/types/router.ts)，集中管理 TypeScript 类型
3. **错误边界**: 创建 [components/error-boundary.tsx](file:///workspace/components/error-boundary.tsx)，全局错误处理

### 性能优化

1. **搜索防抖**: [app/routers/page.tsx](file:///workspace/app/routers/page.tsx) 实现 300ms 防抖
2. **计算缓存**: 使用 `useMemo` 缓存过滤和排序结果

### 代码重构

1. **类型导入优化**: 组件从 `@/lib/types/router` 导入类型
2. **LocalStorage 键统一**: 通过常量管理所有存储键
3. **翻译系统简化**: 支持点号路径的嵌套翻译查找

### Apple 风格设计系统（v0.8.0 新增，v0.10.0 完善）

1. **全局动画**: 定义 slideUp、fadeIn、scaleIn 三种基础动画，配合 6 级 stagger 延迟
2. **品牌色系统**: 新增 brand-50 ~ brand-900 CSS 变量
3. **磨砂玻璃组件**: Header、底部对比栏使用 backdrop-blur-xl 效果
4. **卡片悬停系统**: card-hover、stat-card 工具类统一悬停效果
5. **Nav 激活动画**: nav-link::after 底部线条从 0% 到 100% 宽度动画
6. **Toast/Modal 动画**: toast-enter、toast-exit、modal-content 缩放动画
7. **Stagger 动画**: stagger-1 ~ stagger-6 延迟类
8. **品牌色 Logo**: Header 和 Footer 使用 SVG 图标 + gradient-to-br 渐变背景

## 改进优化建议

### 性能优化

1. **数据分页策略调整**: 当前路由器列表每页显示 12 条，可考虑根据设备类型动态调整
2. **组件懒加载**: 使用 `next/dynamic` 懒加载对比页面和详情页组件
3. **图片优化**: 添加占位图和加载状态，避免布局偏移
4. **搜索防抖**: 搜索框添加 debounce 减少重渲染

### 可维护性改进

1. **类型定义增强**: 将 RouterSpec 接口移至独立文件并添加完整 JSDoc
2. **常量提取**: 将 `ITEMS_PER_PAGE = 12`、`MAX_COMPARE_COUNT = 4` 等魔法数字提取为常量
3. **组件拆分**: `app/routers/page.tsx` (230行) 可考虑拆分筛选和列表区域
4. **测试覆盖**: 添加单元测试和集成测试覆盖核心逻辑

### 功能增强建议

1. **数据持久化升级**: 考虑使用 IndexedDB 或后端 API 替代 LocalStorage
2. **分享功能增强**: 支持生成分享链接包含选中的路由器
3. **收藏功能**: 用户可收藏感兴趣的路由器
4. **价格追踪**: 记录历史价格（需后端支持）
5. **筛选历史**: 记住用户的筛选偏好

### 代码规范

1. **注释规范**: 添加组件功能说明和参数文档
2. **错误处理**: 添加全局错误边界组件
3. **可访问性**: 增强 ARIA 标签和键盘导航支持

## OpenSpec 约定

### 目录结构

```
openspec/
├── project.md              # 项目约定（本文件）
├── AGENTS.md               # AI 助手说明
├── specs/                  # 当前事实 - 已构建的功能
│   └── [capability]/       # 单个功能
│       └── spec.md         # 需求和场景
└── changes/                # 提案 - 待实现的变更
    ├── [change-name]/      # 变更目录（kebab-case，动词开头）
    │   ├── proposal.md     # 提案说明
    │   ├── tasks.md        # 任务清单
    │   ├── design.md       # 技术设计（可选）
    │   └── specs/          # 增量规范
    │       └── [capability]/
    │           └── spec.md
    └── archive/            # 已完成的变更归档
```

### 命名规范

- **功能 ID**: 动词-名词格式，如 `router-list`、`router-detail`
- **变更 ID**: 动词开头的 kebab-case，如 `add-favorite-feature`、`update-router-card`
- **文件命名**: 使用小写字母和连字符

### 规范格式

- 每个功能规范文件包含 `## Requirements` 章节
- 每个需求使用 `### Requirement:` 标题
- 每个需求至少包含一个 `#### Scenario:`
- 场景使用 `- **WHEN**`、`- **THEN**`、`- **AND**` 格式

### 工作流程

1. **创建变更提案**: 在 `changes/` 下创建新目录
2. **编写规范增量**: 在 `changes/[id]/specs/` 下添加规范
3. **验证**: 运行 `openspec validate [id] --strict`
4. **实现**: 按照 `tasks.md` 完成任务
5. **归档**: 部署后移动到 `archive/YYYY-MM-DD-[id]/`

## 现有功能清单

| 功能 ID         | 描述                            | 状态   |
| --------------- | ------------------------------- | ------ |
| router-list     | 路由器列表展示、筛选、排序      | 已实现 |
| router-detail   | 路由器详情展示、用户评价        | 已实现 |
| comparison      | 路由器对比功能                  | 已实现 |
| home-page       | 首页展示、热门推荐 (Apple 风格) | 已实现 |
| reviews         | 用户评价系统                    | 已实现 |
| i18n            | 多语言支持                      | 已实现 |
| navigation      | 导航栏、对比栏 (Apple 磨砂玻璃) | 已实现 |
| footer          | 页脚展示、统计数据 (Apple 风格) | 已实现 |
| search          | 下拉框搜索功能                  | 已实现 |
| theme           | 深色/浅色主题切换               | 已实现 |
| toast           | Toast 消息提示                  | 已实现 |
| error-boundary  | 错误边界处理                    | 已实现 |
| usage-page      | 使用说明页面                    | 已实现 |
| disclaimer-page | 免责声明页面                    | 已实现 |
| not-found       | 404 页面 (渐变圆形设计)         | 已实现 |
| seo             | SEO 优化、Sitemap、Schema.org   | 已实现 |
| storage         | LocalStorage 抽象层             | 已实现 |
| constants       | 应用常量管理                    | 已实现 |

## 待处理变更

- （无待处理变更）

## 设计规范文档

以下设计文档与 OpenSpec 规范共同构成项目设计标准，代码实现必须与两者保持一致：

| 文档             | 路径                                 | 版本     |
| ---------------- | ------------------------------------ | -------- |
| 设计系统规范     | `prototype/design-system.md`         | v0.13.23 |
| 组件库规范       | `prototype/component-library.md`     | v0.13.23 |
| 交互标准         | `prototype/interaction-standards.md` | v0.13.23 |
| 高保真原型（主） | `prototype/prototypes.html`          | v0.13.23 |
| 详情页原型       | `prototype/router-detail.html`       | v0.13.22 |
| 对比页原型       | `prototype/compare.html`             | v0.13.22 |
| 组件库规范预览   | `prototype/wireframes.html`          | v0.13.22 |

> **重要**: 当设计规范与 OpenSpec 规范出现不一致时，以设计规范（design-system.md）为准，并及时更新 OpenSpec 保持同步。

## 版本历史

- **v0.13.20**: 设置面板整合外观/语言 — 设置面板新增「外观」(浅色/深色) 与「语言」(中文/English) 分段切换，整合原独立主题/语言切换器；设置按钮全端显示（移除 `hidden sm:block`）；现含外观/语言/主图/排序/每页数/紧凑/减少动画共 7 项；删除 `theme-switcher.tsx`/`language-switcher.tsx`
- **v0.13.19**: 设置面板扩展 — 应用设置新增「默认排序」(date/price/model)、「每页数量」(12/24/48)、「紧凑密度」、「减少动画」四项，持久化至 LocalStorage；`reduceMotion`/`compactDensity` 经 `<html>` 的 `data-*` 属性由全局 CSS 生效；i18n 补 `settings` 块文案
- **v0.13.18**: 版本同步 — 结构化数值字段与「商品型号主图」开关已在 v0.13.16 落地，设置面板扩展见 v0.13.19
- **v0.13.17**: 修复 — 设置对话框 i18n 路径 bug（顶层 `settings.*` 替代 `footer.settings.*`）、英文 `toast.dismiss` 缺失；全文档体系版本戳同步至 v0.13.17
- **v0.13.16**: 结构化数值字段 + 体验增强 — `RouterSpec` 新增 `ram_mb`/`wireless_speed_mbps`/`port_specs`(`PortSpec`)/`antennas_count`/`dimensions_mm`/`weight_g`（`scripts/struct-fields.cjs` 批量解析，155 款覆盖率 ram_mb/port_specs/dimensions_mm/weight_g 100%、wireless_speed_mbps 97%、antennas_count 92%）；修复分享按钮链接缺失；新增「商品型号主图」设置开关
- **v0.13.15**: 版本同步 — 结构化数值字段类型与 `struct-fields.cjs` 解析脚本就绪，数据回填与功能完善见 v0.13.16
- **v0.13.14**: 修复与数据补全 — 修复 404 页 i18n 键与翻译回退逻辑、消除 ESLint warning；`routers.json` 151→155（补 features、修正 EdgeRouter X、新增 Tenda/MikroTik 中端机型）；新增 `fill-gaps.cjs`/`check-gaps.cjs`、重建 `bump-version.cjs`
- **v0.13.13**: README 美化 — 顶部新增 `public/logo.svg` 横幅，「支持的品牌」改为 16 个品牌 logo 图片网格
- **v0.13.12**: 文档精简 — 去除技术栈与开发部署描述（npm 命令/Node 环境/框架徽章/技术栈节），README 与 README_EN 新增在线演示地址 [https://router.ewuse.com/](https://router.ewuse.com/)
- **v0.13.11**: 数据补全脚本与类型增强 — 新增 `scripts/complete-data.cjs`（批量补全 `image`/`product_url`/`status`/`description` 并归一 `wifi_standard`/`features`）；`RouterSpec` 接口新增 `status: RouterStatus`（`active`/`discontinued`）
- **v0.13.7**: 工程化版本同步 — 落地 `scripts/update-version.js` 参数化升级脚本（覆盖 app 头注释/package.json/APP_VERSION/README/openspec/project.md/prototype 三件套），补齐 v0.13.6 时 openspec 与 prototype 文档版本滞后缺口
- **v0.13.6**: 完善品牌与型号数据 — 全 96 款路由器补充 `brand_zh`/`name` 字段；界面改显示中文品牌名与完整型号名；搜索支持中文品牌与型号
- **v0.13.5**: 文档同步整改 — 统一 OpenSpec 与 prototype 三件套版本戳至 v0.13.5；去除路由器数量硬编码（103 款 → 动态计算）；修正目录结构重复的 app/ 根块；设计规范清单补充主原型 `prototypes.html`；README 版本段与徽章对齐
- **v0.13.0**: 原型打磨与组件库规范完善 — 原型 HTML 全量替换为 Lucide 内联 SVG 图标（移除所有 emoji）；新增 `:focus-visible` 品牌色焦点环、`prefers-reduced-motion` 支持、`role="dialog"`+`aria-modal`+`aria-label` 无障碍；修正 muted 文本对比度至 zinc-600 (#52525b, 7.7:1 AAA)；404 移出主导航；设计规范补充图标规范与准确的 WCAG 对比度表
- **v0.13.0**: shadcn/ui 基础组件库落地 — 初始化 `components/ui/`（Button/Card/Badge/Input/Dialog/DropdownMenu/Separator/Skeleton/Tooltip），核心组件改用 UI 原语；修复 `data.ts` 数据导入路径（`../public`→`../../public`）；修复 Tailwind v4 暗色模式（`@custom-variant dark`）；统一版本号至 v0.13.0
- **v0.10.0**: 设计规范审查与修复 — 修复原型与规范不一致（QuickView 弹窗圆角、按钮圆角、磨砂玻璃效果、移动端菜单遮罩层、卡片 group 类）、Toast spec 与实际代码对齐、统一版本号、补充缺失规范
- **v0.9.0**: 完善设计规范体系 — 新增设计系统规范（design-system.md）、组件库规范（component-library.md）、交互标准（interaction-standards.md），全局品牌色统一（emerald → brand），原型与文档对齐
- **v0.8.0**: Apple 风格设计系统全面升级 — 新增全局动画（slideUp/fadeIn/scaleIn + stagger）、品牌色系统（brand-50~900）、磨砂玻璃效果（Header/对比栏）、卡片悬停系统、Nav 激活动画、渐变 Logo 图标、Hero 全宽背景 + 点阵水印 + 渐变装饰环、404 页面渐变圆形设计、Footer 品牌 Logo、RouterCard 品牌色背景
- **v0.7.1**: 完善 OpenSpec 规范覆盖，补充所有缺失功能规范（theme、toast、error-boundary、usage-page、disclaimer-page、not-found、seo、storage、constants），更新路由器数量至 103 款，整理项目目录结构
- **v0.7.0**: 代码组织优化、常量提取、类型定义增强、搜索防抖、计算缓存、全局错误边界、OpenSpec 规范完善
- **v0.6.0**: 更新文档，支持 103 款路由器（15 个品牌）
- **v0.5.2**: 初始版本，基础功能实现
