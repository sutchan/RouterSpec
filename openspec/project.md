# 项目文档

**项目名称**: RouterSpec
**版本**: v0.7.0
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
- `app/layout.tsx`: 根布局，包含 Provider 嵌套、Header、Footer、ComparisonBar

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
- `components/language-switcher.tsx`: 语言切换组件

## 数据结构
路由器规格接口 (RouterSpec) 包含以下字段：
- `id`: 唯一标识符
- `brand`: 品牌
- `model`: 型号
- `price_range`: 价格区间
- `release_date`: 发布日期
- `release_year`: 发布年份
- `wifi_standard`: WiFi标准 (WiFi 7 / WiFi 7 BE / WiFi 6E / WiFi 6 / WiFi 6+ / WiFi 5)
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
```
/workspace/
├── app/                          # Next.js App Router 页面
│   ├── page.tsx                  # 首页
│   ├── layout.tsx                # 根布局
│   ├── not-found.tsx             # 404 页面
│   ├── globals.css               # 全局样式
│   ├── routers/                  # 路由器相关页面
│   │   ├── page.tsx             # 路由器列表页
│   │   └── [id]/page.tsx        # 路由器详情页
│   ├── compare/page.tsx          # 对比页面
│   ├── usage/page.tsx            # 使用说明页
│   └── disclaimer/page.tsx       # 免责声明页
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
│   └── language-switcher.tsx     # 语言切换
├── context/                      # React Context
│   ├── comparison-context.tsx    # 对比列表状态管理
│   └── translation-context.tsx   # 国际化状态管理
├── hooks/                        # 自定义 Hooks
│   ├── use-click-outside.ts      # 点击外部检测 Hook
│   ├── use-mobile.ts             # 移动端检测 Hook
│   └── use-share.ts              # 分享功能 Hook
├── lib/                          # 工具函数与数据
│   ├── data.ts                   # 路由器数据 (1732 行)
│   ├── utils.ts                  # 工具函数 (cn)
│   ├── translations.ts           # 翻译文件
│   └── i18n/                     # 国际化模块
│       ├── index.ts              # 导出入口
│       ├── en.ts                 # 英文翻译
│       └── zh-CN.ts              # 中文翻译
├── openspec/                     # 项目文档
│   ├── project.md                # 项目规范文档
│   └── AGENTS.md                 # AI 助手说明
├── public/                       # 静态资源
│   └── logo.svg                  # Logo
├── package.json                  # 依赖配置
├── tsconfig.json                 # TypeScript 配置
├── next.config.ts                # Next.js 配置
├── tailwind.config.ts            # Tailwind CSS 配置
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

## 版本历史
- **v0.7.0**: 代码组织优化、常量提取、类型定义增强、搜索防抖、计算缓存、全局错误边界
- **v0.6.0**: 更新文档，明确支持 83 款路由器（15 个品牌）
- **v0.5.2**: 初始版本，基础功能实现
