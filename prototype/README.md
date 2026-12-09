# RouterSpec 原型设计

> 原型版本: v0.13.32 | 更新日期: 2026-12-07 | 高保真原型 + 组件库规范 + 真实数据 + 可交互动效
> 状态说明：四个 HTML 原型保留设计评审基线；运行时卡片图台、规格字段与列数以 `app/` 实现为准。

## 文件说明

| 文件 | 说明 |
|------|------|
| [prototypes.html](prototypes.html) | **高保真可交互原型**：单页应用式导航，含首页/列表/详情/对比/使用说明/免责/404/错误边界 + 快速预览弹窗，带动效与真实数据 |
| [wireframes.html](wireframes.html) | **组件库规范**：基础组件、复合组件、业务组件的可交互预览 + 使用规则（命名/无障碍/行为） |
| [router-detail.html](router-detail.html) | 详情页独立高保真原型（视觉区 + 完整规格表） |
| [compare.html](compare.html) | 对比页独立高保真原型（差异高亮 + 相同项标识） |
| [design-system.md](design-system.md) | 设计系统规范（色彩/字体/间距/圆角/阴影令牌） |
| [component-library.md](component-library.md) | 组件库说明文档 |
| [interaction-standards.md](interaction-standards.md) | 交互规范（动效/无障碍/状态） |

## 如何查看

直接用浏览器打开对应 HTML 即可：
- 体验完整交互 → 打开 `prototypes.html`
- 查阅组件规范 → 打开 `wireframes.html`
- 查看单页精修稿 → 打开 `router-detail.html` / `compare.html`

> 所有原型均支持暗色模式（点击右上角 🌓）与中英文切换。`prototypes.html` 通过 `fetch('../data/routers.json')` 加载仓库内全量数据（当前 **166 款 / 19 个品牌**，离线时降级内置 8 款示例），列表展示全部机型并支持按完整型号名搜索。

## 页面清单（prototypes.html）

- 首页（Hero、统计数据、功能特性、热门机型）
- 路由器列表页（搜索、品牌/WiFi 标准筛选、排序、真实计数）
- 路由器详情页（规格参数、速览卡、特性标签）
- 产品对比页（参数对比表格，差异高亮）
- 使用说明页
- 免责声明页
- 404 页面
- 错误边界页面（含重试）
- 快速预览弹窗（QuickViewModal）

## 组件库清单（wireframes.html）

- 基础组件：Button / Input / Select / Badge / Toggle / Link / Tooltip / Divider
- 复合组件：SearchBar / FilterGroup / SortControl / Pagination / Dialog / Toast / Form / Card
- 业务组件：RouterCard / SpecTable / ComparisonBar / QuickViewModal / ShareButton / CompareRow / LanguageSwitcher / ThemeSwitcher

## UI/UX 优化建议

### 🔴 高优先级

1. **Hero 区域沉浸感** — 应使用全宽背景设计而非卡片式。
2. ✅ **入场动画一致性** — 代码已用 CSS `animate-slide-up` + `stagger-N` 实现，与原型 fade/pop 对齐。
3. **Section 背景交替** — 通过 `bg-white` / `bg-zinc-50` 交替区分 section，增强视觉层次（原型已采用）。
4. ✅ **QuickViewModal 遮罩** — 已通过 shadcn/ui `Dialog` 实现半透明遮罩 + Esc 关闭（v0.13.0）。
5. **对比栏与底部导航冲突** — 桌面端对比栏 `bottom-0`，需确保 z-index 与位置逻辑正确。
6. **空状态图标视觉冲击力** — 原型使用大尺寸渐变圆形背景，代码可增强。

### 🟡 中优先级

7. **Feature 卡片图标背景** — 用品牌色/蓝/紫区分功能类别。
8. **Hero 标题渐变色** — 使用品牌色渐变增强品牌感。
9. **Nav 激活状态下划线** — 原型有动态宽度下划线动画。
10. ✅ **RouterCard 规格字段** — v0.13.31 起卡片第四项改为闪存，价格区间仅在详情页/规格表展示。
11. **结果计数缺失** — 列表页需 "显示 X-Y 共 Z 个结果" 反馈。
12. ✅ **QuickViewModal 国际化** — 已通过 `t()` 消除硬编码英文（v0.13.0）。

### 🟢 低优先级

13. 移动端底部导航文字当前为 `text-[10px]`，如需提升可读性可评估 11px。
14. ✅ Skip to content 链接已实现（`skip-link.tsx`）。
15. ✅ focus-visible 全局样式（v0.13.0）
16. ✅ Footer Logo 图标已实现。
17. Feature 与 Featured 区块分别使用 `md:grid-cols-3` 与 `lg:grid-cols-4`，属不同组件的设计选择。
18. 排序选项不一致（代码 date/price/model vs 原型 品牌/型号）

## 代码超越原型的改进

- 语义化面包屑（`<ol>` + ARIA）
- 移动端菜单遮罩层
- 更完善的对比栏交互（可折叠、实时计数）
- 版本信息展示
- GitHub 社交链接
- 全站 i18n（`t()` 驱动，无硬编码文案）
