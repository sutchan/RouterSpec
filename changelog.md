# Changelog

## v0.7.1
- **新增路由器数据**: 添加 20 款新路由器型号，包括 Xiaomi BE7000T、BE5000、AX9000、AX6000，Huawei BE7 Pro、AX3 Pro，Netgear RB-EORS700S、RB-EORS600S，ASUS ROG GT-AXE16000、RT-AX86U Pro，TP-Link BE19000、Deco BE65，Tenda AX3000、AX1800，Redmi AX6000、AX3000S，ZTE AX3000 Pro、AX5400，Ruijie EW3000GX Pro、EW1800GX Pro
- **优化 README**: 重新设计 README.md 和 README_CN.md，添加版本徽章、项目结构、支持的路由器品牌表格
- **代码组织优化**: 提取常量和类型定义到独立文件，提高代码可维护性
- **版本更新**: 项目版本号更新至 v0.7.1

## v0.7.0
- **代码组织优化**: 创建 lib/constants.ts 统一管理魔法数字
- **类型定义增强**: 创建 lib/types/router.ts 集中管理 TypeScript 类型
- **新增错误边界**: 创建 components/error-boundary.tsx 全局错误处理组件
- **性能优化**: 实现搜索防抖（300ms），使用 useMemo 缓存过滤和排序结果
- **翻译系统简化**: 支持点号路径的嵌套翻译查找
- **LocalStorage 键统一**: 通过常量管理所有存储键
- **版本更新**: 项目版本号更新至 v0.7.0

## v0.6.0
- **新增国际化**: 实现完整的国际化 (i18n) 支持，支持英文和中文切换
- **新增翻译系统**: 创建 `lib/translations.ts` 翻译文件，包含所有 UI 文本
- **新增翻译 Context**: 创建 `context/translation-context.tsx` 提供全局翻译状态
- **新增语言切换器**: 创建 `components/language-switcher.tsx` 组件，支持 EN/中文 切换
- **更新所有页面**: 首页、列表页、详情页、对比页、使用说明、免责声明、404 页面均支持国际化
- **更新所有组件**: Header、Footer、RouterCard、QuickViewModal、SpecTable、Reviews、ComparisonBar、ShareButton 等组件均支持国际化
- **版本更新**: 项目版本号更新至 v0.6.0

## v0.5.2
- **新增页脚**: 创建了完整的页脚组件 (footer.tsx)，包含：
  - 应用介绍和 GitHub 链接
  - 快速导航链接（所有路由器、对比工具）
  - 关于页面链接（使用说明、免责声明）
  - 版权信息和版本号显示
- **新增页面**: 创建了两个新页面：
  - /usage: 使用说明页面，详细介绍应用功能使用方法
  - /disclaimer: 免责声明页面，包含法律声明和条款
- **布局更新**: 更新 layout.tsx，将 Footer 组件集成到页面布局中，实现底部固定布局。
- **版本更新**: 项目版本号更新至 v0.5.2

## v0.5.1
- **图片移除**: 从所有路由器产品数据中移除了 image 字段。
- **图片文件删除**: 删除了 public/routers 目录中的所有 SVG 占位图片文件。
- **组件更新**: 更新所有使用图片的组件，用 Wifi 图标替代图片显示：
  - router-card.tsx: 路由器卡片组件
  - quick-view-modal.tsx: 快速预览模态框
  - app/routers/[id]/page.tsx: 路由器详情页
  - app/compare/page.tsx: 对比页面
  - comparison-bar.tsx: 对比栏组件
- **文档更新**: 更新 openspec/project.md 文档，移除 image 字段说明。
- **版本更新**: 项目版本号更新至 v0.5.1

## v0.3.1
- **图片更新**: 为所有路由器产品添加了 SVG 占位图片。
- **文档新增**: 添加了路由器官方图片资源文档 `openspec/router-images.md`。
- **版本更新**: 项目版本号更新至 v0.3.1

## v0.3.0
- **新增功能**: 路由器列表页面添加了快速预览 (Quick View) 功能。
- **新增功能**: 路由器列表页面添加了排序功能 (按发布时间、价格、型号)。
- **优化**: 路由器列表页面筛选 UI 重构，使用自定义下拉菜单和可点击标签。
- **新增功能**: 路由器列表页面添加了分页功能，每页显示 12 个路由器。
- **优化**: 路由器列表页面添加了"清除所有筛选"按钮。
- **数据更新**: `RouterSpec` 接口新增 `release_year` 字段，并更新了所有路由器数据。
- **图片更新**: 路由器图片已替换为通过 Gemini API 生成的真实产品图

## v0.2.0
- **新增功能**: 实现路由器列表页面。
- **新增功能**: 实现路由器详情页面。
- **新增功能**: 实现路由器对比功能。
- **新增功能**: 实现用户评论功能。
