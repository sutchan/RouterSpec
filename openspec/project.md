# RouterSpec - OpenSpec 项目约定

## 项目概述
**项目名称**: RouterSpec
**版本**: v0.7.1
**描述**: 一个路由器硬件参数查询与对比网站，支持 103 款路由器（15 个品牌）进行横向对比。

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
│   ├── page.tsx                 # 首页入口
│   ├── layout.tsx               # 全局布局，包含所有 Context Provider
│   ├── not-found.tsx            # 404 错误页面
│   ├── globals.css              # 全局样式与 Tailwind 配置
│   ├── sitemap.ts               # SEO 站点地图
│   ├── robots.ts                # SEO 爬虫规则
│   ├── routers/                 # 路由器相关页面
│   │   ├── page.tsx            # 列表页
│   │   ├── [id]/page.tsx       # 详情页
│   ├── compare/page.tsx         # 对比页面
│   ├── usage/page.tsx           # 使用说明
│   └── disclaimer/page.tsx      # 免责声明
├── components/                  # 可复用组件
│   ├── header.tsx               # 顶部导航栏
│   ├── footer.tsx               # 底部页脚
│   ├── router-card.tsx          # 路由器卡片
│   ├── router-grid.tsx          # 路由器网格布局
│   ├── search-filters.tsx       # 搜索筛选组件
│   ├── spec-table.tsx           # 规格表组件
│   ├── reviews.tsx              # 用户评价组件
│   ├── comparison-bar.tsx       # 底部对比栏
│   ├── quick-view-modal.tsx     # 快速预览模态框
│   ├── toast.tsx                # Toast 消息组件
│   ├── error-boundary.tsx       # 错误边界组件
│   └── ... (其他 UI 组件)
├── context/                     # React Context 状态管理
│   ├── comparison-context.tsx   # 对比列表状态
│   ├── translation-context.tsx  # 国际化状态
│   ├── theme-context.tsx        # 主题切换状态
│   └── toast-context.tsx        # 消息提示状态
├── docs/                        # 项目文档
│   ├── CODE_ORGANIZATION.md     # 代码组织说明
│   ├── RELEASE_PROCESS.md       # 发布流程
│   ├── TESTING_GUIDE.md         # 测试指南
│   └── changelog.md             # 变更日志
├── hooks/                       # 自定义 Hooks
│   ├── use-click-outside.ts     # 点击外部检测
│   ├── use-mobile.ts            # 移动端检测
│   └── use-share.ts             # 分享功能
├── lib/                         # 工具库与业务逻辑
│   ├── data.ts                  # 路由器数据加载与访问
│   ├── utils.ts                 # 通用工具函数
│   ├── constants.ts             # 应用常量
│   ├── storage.ts               # LocalStorage 抽象
│   ├── translations.ts          # 翻译文本
│   └── types/                   # TypeScript 类型定义
│       └── router.ts            # 路由器数据模型
├── openspec/                    # OpenSpec 规范文档
│   ├── project.md               # 项目约定（本文件）
│   ├── specs/                   # 功能规范
│   └── changes/                 # 变更提案
└── public/                      # 静态资源
    ├── prototype.html           # 高保真原型（8页面：首页/列表/详情/对比/说明/免责/404/错误）
    ├── data/routers.json        # 路由器数据源
    ├── images/                  # 图片资源
    └── logo.svg                 # Logo
```

## 开发指南

### 环境要求
- Node.js >= 18.x
- npm >= 9.x
- 现代浏览器支持

### 快速开始
```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm start

# 运行测试
npm test

# 代码检查
npm run lint
```

### 代码规范
1. **组件命名**: 使用 PascalCase 命名 React 组件
2. **文件命名**: 使用 kebab-case 命名文件
3. **类型优先**: 所有组件和函数使用 TypeScript 类型定义
4. **样式方案**: 使用 Tailwind CSS 进行样式开发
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
- 详细参数展示
- 多机型对比（最多 4 款）
- 用户评价系统
- 快速预览功能
- 筛选和排序
- 多语言支持（中文/英文）

## 技术栈
- **框架**: Next.js 15.4.9 (App Router)
- **样式**: Tailwind CSS 4.1.11
- **图标**: Lucide React 0.553.0
- **数据**: 本地 JSON 数据模拟，支持 103 款路由器数据（可扩展为数据库）
- **存储**: LocalStorage (用于保存用户评论及对比列表)
- **动画**: Motion 12.23.24
- **工具类**: clsx 2.1.1, tailwind-merge 3.3.1, class-variance-authority 0.7.1

## 目录结构
```
/workspace/
├── app/                          # Next.js App Router 页面
│   ├── page.tsx                  # 首页
│   ├── layout.tsx                # 根布局
│   ├── not-found.tsx             # 404 页面
│   ├── globals.css               # 全局样式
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
│   ├── header.tsx                # 顶部导航栏
│   ├── footer.tsx                # 底部页脚
│   ├── router-card.tsx           # 路由器卡片
│   ├── filter-dropdown.tsx        # 筛选下拉框
│   ├── sort-dropdown.tsx         # 排序下拉框
│   ├── quick-view-modal.tsx       # 快速预览模态框
│   ├── spec-table.tsx            # 规格展示表格
│   ├── reviews.tsx               # 用户评价组件
│   ├── comparison-bar.tsx        # 底部对比栏
│   ├── share-button.tsx          # 分享按钮
│   ├── language-switcher.tsx     # 语言切换
│   ├── theme-switcher.tsx        # 主题切换
│   ├── toast.tsx                 # Toast 消息提示
│   ├── error-boundary.tsx        # 错误边界
│   └── json-ld.tsx               # Schema.org 结构化数据
├── context/                      # React Context
│   ├── comparison-context.tsx    # 对比列表状态管理
│   ├── translation-context.tsx   # 国际化状态管理
│   ├── theme-context.tsx         # 主题状态管理
│   └── toast-context.tsx         # Toast 消息管理
├── docs/                         # 项目文档
│   ├── CODE_ORGANIZATION.md      # 代码组织说明
│   ├── RELEASE_PROCESS.md        # 发布流程
│   ├── TESTING_GUIDE.md          # 测试指南
│   └── changelog.md              # 变更日志
├── hooks/                        # 自定义 Hooks
│   ├── use-click-outside.ts      # 点击外部检测 Hook
│   ├── use-mobile.ts             # 移动端检测 Hook
│   └── use-share.ts             # 分享功能 Hook
├── lib/                          # 工具函数与数据
│   ├── data.ts                   # 路由器数据
│   ├── utils.ts                  # 工具函数 (cn)
│   ├── translations.ts           # 翻译文件
│   ├── types/                    # TypeScript 类型定义
│   │   └── router.ts
│   ├── constants.ts              # 应用常量
│   └── storage.ts                # LocalStorage 抽象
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
│   ├── prototype.html            # 高保真原型（8页面完整交互）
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
- 数据持久化到 LocalStorage (key: `comparison_routers`)

### TranslationContext
管理应用语言状态：
- `locale`: 'en' | 'zh-CN' - 当前语言
- `setLocale(locale)` - 切换语言
- `t(key)` - 翻译函数
- `interpolate(str, values)` - 字符串插值
- 数据持久化到 LocalStorage (key: `locale`)

### ThemeContext
管理应用主题状态：
- `theme`: 'dark' | 'light' - 当前主题
- `setTheme(theme)` - 设置主题
- `toggleTheme()` - 切换主题
- 数据持久化到 LocalStorage (key: `theme`)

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

## 设计风格
- 采用 "Technical Dashboard / Data Grid" 风格，强调数据的清晰展示与对比
- 使用 Slate/Zinc 色系，配合 Monospace 字体展示技术参数
- 支持响应式设计，适配桌面端和移动端
- 强调色：Emerald (用于交互元素和高亮)
- 背景：Zinc-950 (深色主题)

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

| 功能 ID | 描述 | 状态 |
|---------|------|------|
| router-list | 路由器列表展示、筛选、排序 | 已实现 |
| router-detail | 路由器详情展示、用户评价 | 已实现 |
| comparison | 路由器对比功能 | 已实现 |
| home-page | 首页展示、热门推荐 | 已实现 |
| reviews | 用户评价系统 | 已实现 |
| i18n | 多语言支持 | 已实现 |
| navigation | 导航栏、对比栏 | 已实现 |
| footer | 页脚展示、统计数据 | 已实现 |
| search | 下拉框搜索功能 | 已实现 |
| theme | 深色/浅色主题切换 | 已实现 |
| toast | Toast 消息提示 | 已实现 |
| error-boundary | 错误边界处理 | 已实现 |
| usage-page | 使用说明页面 | 已实现 |
| disclaimer-page | 免责声明页面 | 已实现 |
| not-found | 404 页面 | 已实现 |
| seo | SEO 优化、Sitemap、Schema.org | 已实现 |
| storage | LocalStorage 抽象层 | 已实现 |
| constants | 应用常量管理 | 已实现 |

## 待处理变更
- （无待处理变更）

## 版本历史
- **v0.7.1**: 完善 OpenSpec 规范覆盖，补充所有缺失功能规范（theme、toast、error-boundary、usage-page、disclaimer-page、not-found、seo、storage、constants），更新路由器数量至 103 款，整理项目目录结构
- **v0.7.0**: 代码组织优化、常量提取、类型定义增强、搜索防抖、计算缓存、全局错误边界、OpenSpec 规范完善
- **v0.6.0**: 更新文档，支持 103 款路由器（15 个品牌）
- **v0.5.2**: 初始版本，基础功能实现
