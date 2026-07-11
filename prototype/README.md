# RouterSpec 设计原型

> 版本 v0.11.0 · 更新于 2026-07-12

## 文件说明

| 文件 | 说明 |
|------|------|
| `prototype.html` | 高保真可交互原型（单文件 HTML） |
| `design-system.md` | 设计规范 — Token 定义（色彩、字体、间距、动效等） |
| `component-library.md` | 组件库 — 组件实现规范与使用规则 |
| `interaction-standards.md` | 交互标准 — 交互模式、反馈、错误处理规范 |

## 查看方式

```bash
# 在项目根目录启动本地服务器
python3 -m http.server 8765
# 然后在浏览器访问 http://localhost:8765/prototype/prototype.html
```

## 原型页面清单

原型包含以下 8 个设计区块：

1. **Hero** — 首页主视觉区（标题、CTA、信任标签）
2. **Stats** — 数据统计卡片（191 款路由器、24 个品牌、50+ 参数、24/7）
3. **Features** — 功能特性卡片（6 项核心功能）
4. **Router Cards** — 路由器列表卡片（搜索、筛选、分页）
5. **Detail + Compare** — 详情预览与参数对比表
6. **Empty States + 404 + Toast** — 空状态、404 页面、Toast 通知
7. **Design System** — 设计系统展示（色板、排版、圆角、阴影、按钮）
8. **Mobile** — 移动端预览（首页、详情页、对比页）

## 技术栈

- Tailwind CSS（CDN 模式）
- 原生 JavaScript（无框架依赖）
- CSS 自定义属性（主题变量）
- Google Fonts（Bricolage Grotesque、Manrope、JetBrains Mono）

## 交互功能

原型实现了以下交互功能，用于验证用户体验：

- 深色/浅色主题切换（localStorage 持久化）
- 中英文切换
- 搜索筛选（debounce + 品牌下拉）
- 快速预览模态框
- 对比管理（最多 4 款，浮动对比栏 + 动态对比表）
- Toast 通知系统
- 滚动入场动画（IntersectionObserver）
- 统计数字递增动画
- 导航圆点高亮

## 设计规范层级

文档遵循以下职责划分：

- `design-system.md` — **What**：定义设计 Token（颜色值、字号、间距等基础变量）
- `component-library.md` — **How**：描述组件如何使用 Token 组合成界面元素
- `interaction-standards.md` — **When**：定义交互时机、反馈方式、错误处理流程

如遇数值冲突，以 `design-system.md` 为单一真相源。
