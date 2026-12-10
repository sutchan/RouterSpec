# RouterSpec 组件库规范

> 版本: v0.13.47 | 更新时间: 2026-12-10

本文档定义了 RouterSpec 项目的所有组件规范，包括基础组件、复合组件、业务组件及其使用规则。

---

## 1. 组件分类

| 分类 | 说明 | 示例 |
|------|------|------|
| **基础组件** | 原子级 UI 元素，无业务逻辑 | 按钮、输入框、徽章、分割线 |
| **复合组件** | 由基础组件组合而成 | 表单、卡片、表格、弹窗 |
| **业务组件** | 包含特定业务逻辑 | 路由器卡片、对比栏、规格表 |

---

## 1.1 shadcn/ui 基础组件库（components/ui/）

项目已通过 shadcn/ui (new-york) 初始化 `app/components/ui/` 基础组件库，所有交互组件统一基于 Radix UI primitives 实现，保证键盘可达、ARIA 规范与暗色模式一致。下列原语对应第 2~4 节的手写规范实现：

| 原语 | 文件 | 关键变体 / 属性 | 对应规范 |
|------|------|----------------|----------|
| `Button` | `button.tsx` | `variant`: default / secondary / outline / ghost / destructive / link；`size`: default / sm / lg / icon；支持 `asChild` | §2.1 按钮 |
| `Card` | `card.tsx` | `Card` / `CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter`（`rounded-2xl`） | §3.1 卡片 |
| `Badge` | `badge.tsx` | `variant`: default / secondary / outline / brand（`rounded-full`） | §2.3 徽章 |
| `Input` | `input.tsx` | `rounded-xl` + 品牌聚焦环 | §2.2 输入框 |
| `Dialog` | `dialog.tsx` | `DialogContent`（`rounded-3xl`）+ `DialogTitle` / `DialogDescription`；受控 `open` | §3.4 弹窗 |
| `DropdownMenu` | `dropdown-menu.tsx` | Radix `DropdownMenuContent`（`rounded-xl`）+ `DropdownMenuItem` | §4.9 下拉菜单 |

> **核心规则**：业务组件（router-card、quick-view-modal、comparison-bar、header、search-filters、sort-dropdown、error-boundary、reviews 等）必须引用 `components/ui/` 原语，禁止重复手写按钮 / 卡片 / 弹窗等基础结构。

## 2. 基础组件

### 2.1 按钮

#### 主 CTA 按钮

```tsx
<button className="rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white
  hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25
  active:scale-[0.98] transition-all
  inline-flex items-center justify-center gap-2">
  浏览全部路由器
  <ArrowRight className="h-5 w-5" />
</button>
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-full` |
| 背景 | `bg-brand-600` |
| 悬停 | `hover:bg-brand-500` + `hover:shadow-lg hover:shadow-brand-500/25` |
| 激活 | `active:scale-[0.98]` |
| 字号 | `text-base` / `text-sm` |
| 字重 | `font-semibold` |
| 内间距 | `px-8 py-3.5` (大) / `px-6 py-3` (中) / `px-4 py-2` (小) |
| 图标间距 | `gap-2` |

#### 次要按钮

```tsx
<button className="rounded-full px-8 py-3.5 text-base font-semibold
  text-zinc-700 dark:text-zinc-300
  bg-white dark:bg-zinc-800/80
  hover:bg-zinc-50 dark:hover:bg-zinc-800
  border border-zinc-200 dark:border-zinc-700
  active:scale-[0.98] transition-all">
  开始对比
</button>
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-full` |
| 背景 | `bg-white dark:bg-zinc-800/80` |
| 边框 | `border border-zinc-200 dark:border-zinc-700` |
| 文字 | `text-zinc-700 dark:text-zinc-300` |
| 悬停 | `hover:bg-zinc-50 dark:hover:bg-zinc-800` |
| 激活 | `active:scale-[0.98]` |

#### 功能按钮（对比/收藏等圆形按钮）

```tsx
<button className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center
  rounded-full bg-white/90 text-zinc-600 backdrop-blur-sm
  hover:bg-brand-600 hover:text-white
  transition-all touch-target">
  <Plus className="h-4 w-4" />
</button>
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-full` |
| 尺寸 | `h-8 w-8` (mobile) / `h-10 sm:w-10` (desktop) |
| 背景 | `bg-white/90` + `backdrop-blur-sm` |
| 悬停 | `hover:bg-brand-600 hover:text-white` |
| 已选中 | `bg-brand-600 text-white shadow-lg shadow-brand-500/30` |
| 触摸目标 | `touch-target` (最小 44×44px) |

#### 文字按钮

```tsx
<button className="text-sm font-semibold text-brand-600 hover:text-brand-500
  dark:text-brand-400 transition-colors inline-flex items-center gap-1">
  查看全部
  <ChevronRight className="h-4 w-4" />
</button>
```

#### 危险按钮

```tsx
<button className="px-4 py-2 text-sm font-semibold text-red-600 dark:text-red-400
  hover:bg-red-50 dark:hover:bg-red-900/20
  rounded-full transition-colors">
  清空对比
</button>
```

### 2.2 输入框

```tsx
<input type="text"
  className="w-full pl-12 pr-4 py-3
    bg-white dark:bg-zinc-900
    border border-zinc-200 dark:border-zinc-800
    rounded-xl
    text-zinc-900 dark:text-white
    placeholder-zinc-400 dark:placeholder-zinc-500
    focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500
    text-sm sm:text-base" />
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-xl` |
| 边框 | `border border-zinc-200 dark:border-zinc-800` |
| 聚焦 | `focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500` |
| 内间距 | `py-3 pl-12 pr-4` |
| 字号 | `text-sm` (mobile) / `text-base` (desktop) |
| 图标定位 | `absolute left-4 top-1/2 -translate-y-1/2` |

### 2.3 徽章 (Badge)

#### WiFi 标准徽章

```tsx
<span className="rounded-full bg-brand-600/90 px-2.5 py-1 text-xs font-bold text-white
  shadow-sm shadow-brand-500/30 backdrop-blur-sm">
  WiFi 7
</span>
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-full` |
| 背景 | `bg-brand-600/90` + `backdrop-blur-sm` |
| 阴影 | `shadow-sm shadow-brand-500/30` |
| 文字 | `text-xs font-bold text-white` |

#### 品牌徽章

```tsx
<span className="rounded-md px-2 py-0.5 text-xs font-semibold
  text-blue-600 dark:text-blue-400
  bg-blue-100 dark:bg-blue-900/30">
  ASUS
</span>
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-md` |
| 字号 | `text-xs font-semibold` |
| 颜色 | 按品牌色系统变化 |

#### 统计徽章（Hero 区域）

```tsx
<div className="inline-flex items-center gap-2 px-4 py-2
  bg-brand-100 dark:bg-brand-900/30
  rounded-full
  text-brand-700 dark:text-brand-300
  text-sm font-semibold">
  <svg className="w-4 h-4" ... />
  支持 {count} 款路由器，涵盖 {brands} 个品牌
</div>
```

#### 在售状态徽章 (v0.13.11+)

详情页展示路由器在售状态，由 `RouterSpec.status`（`'active' | 'discontinued'`）驱动，`release_year < 2020` 判定为停产。

```tsx
{/* active 在售 */}
<span className="rounded-full px-2.5 py-1 text-xs font-semibold
  bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
  在售
</span>
{/* discontinued 停产 */}
<span className="rounded-full px-2.5 py-1 text-xs font-semibold
  bg-zinc-200 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
  停产
</span>
```

| 状态 | 背景 | 文字 |
|------|------|------|
| `active` 在售 | `bg-emerald-100` / `dark:bg-emerald-900/30` | `text-emerald-700` / `dark:text-emerald-300` |
| `discontinued` 停产 | `bg-zinc-200` / `dark:bg-zinc-800` | `text-zinc-600` / `dark:text-zinc-400` |

#### 设置面板与 Segmented 分段控件 (v0.13.16+)

应用设置由 Header 齿轮按钮（`SettingsDialog`）统一承载，v0.13.20 起整合外观与语言，共 7 项：外观（浅色/深色）、语言（简体中文/繁體中文/English）、商品型号主图、默认排序、每页数量、紧凑密度、减少动画。**设置按钮在所有端显示**（不限定 `sm:block`）。

- 外观/语言等二元或枚举选项使用 `Segmented` 分段控件（如浅色|深色、简体中文|繁體中文|English）。
- 设置项以 `Switch` 承载开关（商品型号主图、紧凑密度、减少动画），以 `Select` 承载选项（默认排序、每页数量）。
- 全部持久化至 `localStorage['routerspec_settings']`（`settingsStorage`/`AppSettings`）；`reduceMotion`/`compactDensity` 经 `<html>` 的 `data-*` 属性由全局 CSS 生效。
- i18n 文案位于 `settings` 顶层块（`settings.appearance`/`settings.language` 等）。

### 2.4 Chip 标签

用于对比栏中的已选项标识。

```tsx
<div className="compare-chip flex items-center gap-2 px-3 py-1.5
  bg-zinc-100 dark:bg-zinc-800
  rounded-full
  text-xs sm:text-sm font-medium
  whitespace-nowrap
  transition-all">
  <span>RT-AX88U</span>
  <button className="text-zinc-400 hover:text-red-500 transition-colors">
    <X className="w-3.5 h-3.5" />
  </button>
</div>
```

| 属性 | 值 |
|------|-----|
| 圆角 | `rounded-full` |
| 背景 | `bg-zinc-100 dark:bg-zinc-800` |
| 悬停 | 渐变为品牌色背景 + 白色文字（`.compare-chip:hover`） |
| 内间距 | `px-3 py-1.5` |
| 图标 | `w-3.5 h-3.5` 删除按钮 |

### 2.5 分割线

```tsx
<hr className="border-zinc-200 dark:border-zinc-800" />
```

#### 移动端菜单分割线

```tsx
<div className="my-4 border-t border-zinc-200 dark:border-zinc-800" />
```

---

## 2.6 图标规范 (Lucide SVG)

所有图标必须使用 **Lucide** 图标库的 SVG（React 端 `lucide-react`，静态原型端内联 Lucide SVG，路径同源），**严禁使用 emoji 作为 UI 图标**（如 ⚡ 📊 🛡️ ◐ 等）。

| 场景 | 尺寸 | 对应实现 |
|------|------|----------|
| 移动端底部导航 | 20px | `h-5 w-5` |
| Header / 操作按钮 | 18–20px | `h-5 w-5` |
| 卡片操作按钮 | 16px | `h-4 w-4` |
| Feature 图标 | 28px | `h-7 w-7` |
| 行内小图标 | 14px | `h-3.5 w-3.5` |

- 描边：`stroke-width="2"`，`fill="none"`，`stroke="currentColor"`
- 装饰性大图标可降为 `stroke-width="1.5"`
- 颜色跟随文字（`currentColor`）；禁用 / 占位用 `zinc-400`
- 图标与文字组合固定 `gap-2`（8px）

> **核心规则**：业务组件中凡需图标，必须引用 Lucide；原型 HTML 已内置 `ICONS` 映射（bar-chart / zap / shield / sun / moon / home / grid / arrow-left-right / help-circle / plus / eye / x / arrow-right / check / check-circle）并由 `icon()` 统一渲染。

---

## 3. 复合组件

### 3.1 卡片

#### 路由器卡片

```
+----------------------------------+
| [品牌色条]                        |
| [5:4 白底产品图台]               |
| [品牌角标]      [WiFi 标准角标]  |
+----------------------------------+
| 品牌中文名（眉标）                |
| 型号名称                          |
| CPU / RAM / 速率 / 闪存           |
| [+ 对比] [眼]        → 查看详情  |
+----------------------------------+
```

| 部分 | 规范 |
|------|------|
| 容器 | `rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900` |
| 图片区 | `aspect-[5/4]` + 全幅白底 + 无内边距（产品图铺满容器）+ `translateY(-2px) scale(1.05)` 悬停；缺实拍图时品牌 Logo 放在 30% × 30% 居中框架内，不撑满图台 |
| WiFi 徽章 | 卡片图台 `rounded-full bg-zinc-900/85`；快速预览 `bg-brand-600/90` |
| 操作按钮 | `rounded-full` 圆形，悬停变品牌色 |
| 内容区 | `p-4 sm:p-5` |
| 品牌徽章 | `rounded-md` 按品牌色 |
| 型号 | `text-lg sm:text-xl font-bold` |
| 参数 | `text-xs font-mono`，四宫格浅色面板：CPU / 内存 / 速率 / 闪存 |
| 悬停效果 | `card-hover` → `translateY(-2px)` + 阴影 |

> 列表布局：桌面默认三列 5:4 图台；紧凑密度切换为桌面四列 16:9 图台；关闭机型图偏好时仍显示中性占位图。

#### 统计卡片

```
+------------------+
|    {count}       | (gradient-text, extrabold)
|   款路由器        | (text-sm, medium)
+------------------+
```

| 属性 | 值 |
|------|-----|
| 容器 | `rounded-xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50` |
| 数值 | `text-3xl sm:text-4xl lg:text-5xl font-extrabold gradient-text` |
| 标签 | `text-xs sm:text-sm font-medium text-zinc-500` |
| 悬停 | `stat-card:hover` → `border-brand-500/30` + 阴影 |

#### Feature 卡片

```
+----------------------------------+
|  [图标区 56×56/80×80]            |
|  标题                             |
|  描述文字                          |
+----------------------------------+
```

| 属性 | 值 |
|------|-----|
| 容器 | `rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30` |
| 图标区 | `w-14 h-14 sm:w-20 sm:h-20 rounded-2xl` + 功能色背景 |
| 图标 | `w-7 h-7 sm:w-10 sm:h-10` + 功能色 |
| 标题 | `text-lg sm:text-xl font-bold` |
| 描述 | `text-sm sm:text-base text-zinc-500 leading-relaxed` |
| 悬停 | `hover:border-brand-500/30 hover:shadow-lg` |

### 3.2 规格表格

```
+------------------+------------------------+
| WiFi 标准        | 802.11ax (WiFi 6)      |
+------------------+------------------------+
| 无线速度         | 6000 Mbps              |
+------------------+------------------------+
```

| 属性 | 值 |
|------|-----|
| 容器 | `rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden` |
| 标题区 | `border-b border-zinc-200 dark:border-zinc-800` |
| 行 | `hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors` |
| 交替行 | `bg-zinc-50/50 dark:bg-zinc-900/20` |
| 左侧单元格 | `text-sm font-medium text-zinc-600 dark:text-zinc-500 w-1/3` |
| 右侧单元格 | `text-sm font-mono text-zinc-900 dark:text-white` |
| 高亮值 | `font-bold text-brand-600 dark:text-brand-400` |
| 内间距 | `px-5 sm:px-6 py-3.5 sm:py-4` |

### 3.3 对比表格

对比页的多列规格表格。

| 属性 | 值 |
|------|-----|
| 左侧标签列 | `bg-zinc-50/50 dark:bg-zinc-900/30 text-sm font-medium text-zinc-600 dark:text-zinc-500` |
| 悬停指示条 | `before:w-[3px] before:bg-brand-500 before:opacity-0 hover:before:opacity-100` |
| 产品头图片 | `aspect-square rounded-xl border border-zinc-200 dark:border-zinc-800` |
| 删除按钮 | `w-6 h-6 rounded-full` 绝对定位右上角 |

### 3.4 弹窗 (Modal)

#### QuickView 快速预览弹窗

```
+----------------------------------------+
| [图片] [品牌徽章] [型号]    [X 关闭]   |
| 价格                                    |
|                                        |
| [规格卡片] [规格卡片]                  |
| [规格卡片] [规格卡片]                  |
|                                        |
| [查看详情] [加入对比]                  |
+----------------------------------------+
```

| 属性 | 值 |
|------|-----|
| 遮罩 | `fixed inset-0 z-[60] bg-black/50 animate-fade-in` |
| 容器 | `rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl` |
| 尺寸 | `max-w-2xl max-h-[90vh] overflow-y-auto` |
| 关闭按钮 | `h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm` |
| 规格卡片 | `rounded-xl bg-zinc-50 dark:bg-zinc-800` |
| WiFi 徽章 | `rounded-full bg-brand-600/90` (替代原型 `bg-black/70`) |
| 品牌徽章 | `rounded-full bg-brand-100` (替代原型 `rounded-full border`) |
| 主操作按钮 | `rounded-full bg-brand-600` |
| 次操作按钮 | `rounded-full border border-zinc-200` |

### 3.5 分页组件

```
[←] [1●] [2] [3] ... [9] [→]
```

| 属性 | 值 |
|------|-----|
| 容器 | `flex items-center justify-center gap-1.5 sm:gap-2` |
| 按钮 | `w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-zinc-200 dark:border-zinc-800` |
| 当前页 | `rounded-lg bg-brand-600 text-white font-semibold` + 下方小圆点标识 |
| 禁用 | `disabled:opacity-40 disabled:cursor-not-allowed` |
| 悬停 | `hover:bg-zinc-100 dark:hover:bg-zinc-800` |

---

## 4. 业务组件

### 4.1 Header 导航栏

```tsx
<header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl dark:bg-zinc-950/80
  border-b border-zinc-200/60 dark:border-zinc-800/60 transition-all duration-300">
```

| 属性 | 值 |
|------|-----|
| 位置 | `sticky top-0 z-50` |
| 高度 | `h-14` (mobile) / `h-16` (desktop) |
| 背景 | `bg-white/80 backdrop-blur-xl` |
| 滚动阴影 | `shadow-sm` (滚动后添加) |
| Logo | `rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 shadow-sm shadow-brand-500/25` |
| 导航链接 | `nav-link rounded-lg px-3 py-2 text-sm font-medium` |
| 激活颜色 | `text-brand-600 dark:text-brand-400` + 底部线条 100% |
| 对比按钮 | `rounded-full bg-brand-600` |
| 移动端菜单 | `fixed top-14 z-50 bg-white/95 backdrop-blur-xl` + 遮罩层 |
| 移动端项 | `rounded-xl px-4 py-4 text-base font-medium`，激活 `bg-brand-50 text-brand-600` |

### 4.2 Footer 页脚

| 属性 | 值 |
|------|-----|
| 背景 | `bg-white dark:bg-zinc-950 border-t border-zinc-200/60` |
| 布局 | 4 列 grid (`md:grid-cols-4`) |
| Logo | 同 Header Logo |
| 链接 | `text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white` |
| 底部 | `mt-10 border-t border-zinc-200 pt-8` 分隔 |
| 版本标识 | `rounded bg-zinc-100 px-2 py-1 font-mono text-xs` |

### 4.3 底部对比栏

```tsx
<div id="comparison-bar" className="fixed bottom-16 left-0 right-0 z-50
  border-t border-zinc-200/60 bg-white/95 backdrop-blur-xl shadow-2xl
  dark:border-zinc-800/60 dark:bg-zinc-950/95 md:bottom-0">
```

| 属性 | 值 |
|------|-----|
| 位置 | `fixed bottom-16 md:bottom-0 z-50` |
| 背景 | `bg-white/95 backdrop-blur-xl shadow-2xl` |
| 数字高亮 | `text-brand-600 dark:text-brand-400` |
| Chip 标签 | `rounded-full bg-zinc-100 dark:bg-zinc-800` |
| 清空按钮 | `rounded-full` 红色文字 |
| 开始对比按钮 | `rounded-full bg-brand-600 hover:bg-brand-500 shadow-sm shadow-brand-500/20` |

### 4.4 移动端底部导航

```tsx
<nav className="fixed bottom-0 left-0 right-0 z-40
  border-t border-zinc-200 bg-white/95 backdrop-blur-xl
  dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden">
```

| 属性 | 值 |
|------|-----|
| 高度 | `h-14` |
| 背景 | `bg-white/95 backdrop-blur-xl` |
| 项间距 | `gap-0.5` |
| 项内间距 | `px-3 py-2` |
| 文字标签 | `text-[10px] font-medium` |
| 图标 | `h-5 w-5` |
| 激活色 | `text-brand-600 dark:text-brand-400` |

### 4.5 Toast 消息

| 类型 | 背景色 | 持续时间 |
|------|--------|----------|
| success | `bg-brand-50` / `dark:bg-brand-500/10` | 2.5s |
| info | `bg-blue-50` / `dark:bg-blue-500/10` | 4s |
| warning | `bg-amber-50` / `dark:bg-amber-500/10` | 5s |
| error | `bg-red-50` / `dark:bg-red-500/10` | 5s |

| 属性 | 值 |
|------|-----|
| 位置 | `fixed top-4 right-4 z-[100]` |
| 容器 | `rounded-xl shadow-lg flex items-center gap-3` |
| 进入 | `slideInRight 0.3s ease-out` |
| 退出 | 即时移除（代码中未接 `toast-exit` 动画） |
| 图标 | `h-5 w-5` |
| 文字 | `text-sm` |

### 4.6 用户评价

```
+----------------------------------+
| [头像] 用户名        ★★★★★       |
|        日期                       |
|  评价内容...                      |
+----------------------------------+
```

| 属性 | 值 |
|------|-----|
| 容器 | `rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6` |
| 头像 | `w-10 h-10 rounded-full bg-gradient-to-br` |
| 评分 | `text-yellow-400 text-sm` |
| 内容 | `text-sm text-zinc-600 dark:text-zinc-500 leading-relaxed` |

### 4.7 面包屑（Breadcrumb）

```
首页  ›  全部路由器  ›  ASUS RT-AX88U
```

| 属性 | 值 |
|------|-----|
| 容器 | `flex items-center gap-2 text-sm` |
| 分隔符 | `text-zinc-400`（ChevronRight 图标或 `›`） |
| 链接 | `text-zinc-500 dark:text-zinc-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors` |
| 当前页 | `text-zinc-900 dark:text-white font-medium` |

### 4.8 回到顶部按钮（Back to Top，仅原型）

| 属性 | 值 |
|------|-----|
| 容器 | `fixed bottom-20 right-4 z-30 md:bottom-6 w-10 h-10 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full shadow-lg` |
| 图标 | `w-5 h-5 text-zinc-600 dark:text-zinc-500` |
| 显示条件 | 滚动距离 > 600px |
| 动画 | `opacity-0 translate-y-2` → `opacity-100 translate-y-0`（`transition-all`） |
| 点击行为 | `window.scrollTo({ top: 0, behavior: 'smooth' })` |

### 4.9 下拉菜单（Dropdown）

```
+------------------------+
|  选项 1                |
|  选项 2  ✓            |
|  选项 3                |
+------------------------+
```

| 属性 | 值 |
|------|-----|
| 容器 | `dropdown-menu absolute z-50 mt-2 w-48 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg` |
| 打开动画 | `opacity: 0; visibility: hidden; transform: translateY(-8px) scale(0.96)` → `opacity: 1; visibility: visible; transform: translateY(0) scale(1)` |
| 时长 | `0.2s cubic-bezier(0.16, 1, 0.3, 1)` |
| 选项 | `px-4 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors` |
| 选中项 | `text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20` |
| 关闭行为 | 点击外部关闭 |

### 4.10 骨架屏（Skeleton，仅原型）

| 属性 | 值 |
|------|-----|
| 基础样式 | `animate-skeleton bg-zinc-200 dark:bg-zinc-800 rounded` |
| 卡片骨架 | `aspect-[5/4] rounded-2xl`（原型示意，代码未实现骨架屏） |
| 文字骨架 | `h-4 w-3/4 rounded` |
| 标题骨架 | `h-6 w-1/2 rounded` |
| 动画 | `shimmer 1.5s ease-in-out infinite`（背景渐变从左到右） |

### 4.11 语言切换器（Language Switcher）

| 属性 | 值 |
|------|-----|
| 桌面端 | Header 设置面板内的 `Segmented` 分段控件（三语选项） |
| 移动端 | 同一设置面板内的 `Segmented` 分段控件（三语选项） |
| 存储 | `localStorage['routerspec_locale']` |

### 4.12 Tooltip（仅原型，代码未实现）

| 属性 | 值 |
|------|-----|
| 容器 | `absolute z-50 px-3 py-1.5 text-xs font-medium text-white bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 rounded-lg whitespace-nowrap` |
| 显示 | `opacity-0 invisible` → `opacity-100 visible` on hover/focus |
| 位置 | 默认 `bottom-full left-1/2 -translate-x-1/2 mb-2` |
| 箭头 | 使用 CSS 三角形或伪元素 |

### 4.13 边界态（Empty / Error / Loading）

数据驱动的视图（列表、搜索、详情）必须显式处理三种非「正常结果」状态，避免空白页或裸错误：

| 状态 | 触发场景 | 必需元素 | 文案约定 |
|------|---------|---------|---------|
| **Loading** | 首屏拉取数据、刷新 | 骨架屏（见 4.10）+ 提示 | `正在加载机型数据…` |
| **Empty** | 筛选/搜索无匹配 | 图标 + 标题 + 说明 + 「清除筛选」按钮 | `未找到匹配的机型` / `试着更换关键词或清除筛选条件。` |
| **Error** | 请求失败（网络/HTTP 非 2xx） | 图标 + 标题 + 说明 + 「重新加载」按钮 | `数据加载失败` / `无法读取路由器数据，请检查网络后重试。` |

**样式约定**
- 容器：`.state-box` 居中布局，`padding:48px 20px`，文字用 `--muted`，标题用 `--fg`。
- 图标 `40px`，标题 `17px/700`，说明 `14px`；操作按钮复用 2.1 按钮规范。
- 骨架屏：仅原型提供；代码当前未实现 `loading.tsx` / skeleton 组件，示例数据直接渲染。
- 离线降级：原型在 `fetch` 失败时回退至内置 `FALLBACK` 示例数据并以 Toast 提示 `已使用离线示例数据 (8 款)`，保证评审可离线查看。

**可访问性**
- Loading 容器加 `aria-live="polite"`；Empty/Error 提供可聚焦的操作按钮，键盘可达。

---

## 5. 组件使用规则

### 5.1 命名规范

- **文件命名**: kebab-case，如 `router-card.tsx`
- **组件命名**: PascalCase，如 `RouterCard`
- **Props 接口**: PascalCase + Props 后缀，如 `RouterCardProps`
- **ID 属性**: kebab-case，如 `site-header`、`mobile-nav`

### 5.2 类型定义

- 所有组件 Props 使用 TypeScript 接口
- 使用 `'use client'` 标记客户端组件
- 事件类型使用 React 内置类型（如 `MouseEvent`）

### 5.3 国际化

- 所有用户可见文字使用 `t()` 翻译函数
- 禁止硬编码中文/英文文字
- 翻译 key 使用点号路径，如 `nav.home`、`card.addToCompare`

### 5.4 可访问性

- 所有交互元素必须添加 `aria-label`
- 按钮使用 `aria-pressed` 表示切换状态
- 导航使用 `role="navigation"` + `aria-label`
- 弹窗使用 `role="dialog"` + `aria-modal="true"`
- 图片使用 `alt` 属性
- 焦点样式：`*:focus-visible` → `outline: 2px solid #059669`

### 5.5 触摸目标

所有可交互元素必须满足最小触摸目标 44×44px：

```css
.touch-target { min-height: 44px; min-width: 44px; }
```

### 5.6 响应式断点

| 断点 | Tailwind | 用途 |
|------|----------|------|
| sm | 640px | 手机横屏/小平板 |
| md | 768px | 平板/导航切换点 |
| lg | 1024px | 桌面 |
| xl | 1280px | 大桌面 |

### 5.7 动画使用原则

1. **页面加载**: 使用 `animate-slide-up` + `stagger-N` 渐进式入场
2. **悬停反馈**: 所有悬停元素添加过渡动画
3. **弹窗**: 使用 `scaleIn` 动画
4. **Toast**: 使用滑入/滑出动画
5. **尊重偏好**: `prefers-reduced-motion` 时禁用所有动画
6. **性能优先**: 优先使用 `transform` 和 `opacity` 动画（GPU 加速）

### 5.8 深色模式规则

1. 所有组件必须支持深色模式
2. 使用 `dark:` 前缀覆盖样式
3. 背景色使用 `zinc-950`（页面）和 `zinc-900`（卡片）
4. 品牌激活色使用 `brand-400`（替代 light 的 `brand-600`）
5. 分割线透明度提高：`border-zinc-800/60`
6. 磨砂玻璃使用 `bg-zinc-950/80` 或 `bg-zinc-950/95`

### 5.9 翻页条

- 桌面端：`上一页` + 页码组 + `下一页`；页码为 `44px` 高圆角按钮，当前页用品牌色实心填充，首尾页始终可见。
- 页码超过 7 页时插入 `…`，只保留当前页左右邻域；靠近首页/尾页时补足相邻页码，不显示单侧省略号。
- 移动端：隐藏页码组，改为图标式前后翻页，上方展示「第 X 页，共 Y 页」摘要。
- 上一页/下一页禁用时降低透明度且不可点击；所有按钮带 `aria-label`，当前页带 `aria-current="page"`。
- 翻页后回到列表顶部，`reduceMotion` 为真时不使用平滑滚动。
