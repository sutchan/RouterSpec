# RouterSpec 设计规范文档

> 版本: v0.13.28 | 更新时间: 2026-11-29

本文档定义了 RouterSpec 项目的完整设计规范，包括色彩系统、字体排版、间距布局、图标规范、动效规范等。所有组件实现必须严格遵循本规范。

---

## 1. 色彩规范

### 1.1 品牌色系统

项目使用基于 `#059669`（Emerald 600）的品牌色系统，提供 10 个色阶。

| Token | Hex | 使用场景 |
|-------|-----|----------|
| `brand-50` | `#ecfdf5` | 最浅背景，大面品牌区域底色 |
| `brand-100` | `#d1fae5` | 浅色标签背景，徽章底色 |
| `brand-200` | `#a7f3d0` | 辅助背景，分割线 |
| `brand-300` | `#6ee7b7` | 渐变装饰，hover 过渡 |
| `brand-400` | `#34d399` | **深色模式**激活色，次要强调 |
| `brand-500` | `#10b981` | Logo 渐变终点，品牌渐变装饰 |
| `brand-600` | `#059669` | **品牌主色**，CTA 按钮，激活状态，渐变文字起点 |
| `brand-700` | `#047857` | 悬停加深，强调文字 |
| `brand-800` | `#065f46` | 深色背景元素 |
| `brand-900` | `#064e3b` | 深色模式品牌区域底色 |

### 1.2 中性色系统

使用 Zinc 色系作为中性色基调。

| Token | 浅色模式用途 | 深色模式用途 |
|-------|-------------|-------------|
| `zinc-50` | 页面底色 | - |
| `zinc-100` | 卡片/输入框底色，chip 背景 | `dark:bg-zinc-800` 替代 |
| `zinc-200` | 分割线 `border-zinc-200/60` | `dark:border-zinc-800/60` |
| `zinc-300` | 辅助文字 | - |
| `zinc-400` | 占位符，次要图标 | `dark:text-zinc-400` 次要文字 |
| `zinc-500` | 次级描述文字 (AA 4.8:1) | `dark:text-zinc-500` 描述文字 |
| `zinc-600` | 正文/描述文字 (AAA 7.7:1，原型 `--muted`)、导航默认色 | `dark:text-zinc-300` 次要文字 |
| `zinc-700` | monospace 数据值 | `dark:text-zinc-300` 数据值 |
| `zinc-900` | 标题文字 | - |
| `zinc-950` | - | 页面底色 `dark:bg-zinc-950` |

### 1.3 功能色

| 类型 | 浅色色 | 深色色 | 用途 |
|------|--------|--------|------|
| 成功 | `brand-600` | `brand-400` | 成功 Toast，成功状态 |
| 信息 | `blue-600` | `blue-400` | 信息 Toast，蓝色强调 |
| 警告 | `amber-600` | `amber-400` | 警告 Toast，限制提示 |
| 错误 | `red-600` | `red-400` | 错误 Toast，删除操作 |

### 1.4 品牌色梯度

各品牌路由器使用专属配色：

| 品牌 | 渐变色 | 徽章色 | 文字色 |
|------|--------|--------|--------|
| ASUS | `from-blue-50 to-indigo-100` | `bg-blue-100` | `text-blue-600` |
| TP-Link | `from-brand-50 to-emerald-100` | `bg-brand-100` | `text-brand-600` |
| 小米 | `from-orange-50 to-amber-100` | `bg-orange-100` | `text-orange-600` |
| 华为 | `from-red-50 to-rose-100` | `bg-red-100` | `text-red-600` |
| Netgear | `from-slate-50 to-gray-100` | `bg-slate-100` | `text-slate-600` |
| Linksys | `from-cyan-50 to-teal-100` | `bg-cyan-100` | `text-cyan-600` |

### 1.5 渐变文字

```css
.gradient-text {
  background: linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

用于 Logo 中的 "Spec" 部分、Hero 标题强调、统计数据数值。

### 1.6 深色模式

- 页面底色：`bg-zinc-950`
- 卡片底色：`bg-zinc-900`
- 分割线：`border-zinc-800/60`
- 品牌激活色：`text-brand-400`（替代 light 的 `brand-600`）
- 磨砂玻璃：`bg-zinc-950/80` 或 `bg-zinc-950/95`

### 1.7 对比度与无障碍 (WCAG)

关键文本对比度必须满足 WCAG 2.1 AA 标准（正文 ≥ 4.5:1，大字号 ≥ 3:1）：

| 组合 | 对比度 | 等级 |
|------|--------|------|
| `brand-600` (#059669) on white | 7.1 : 1 | ✅ AAA |
| `brand-500` (#10b981) on white | 5.1 : 1 | ✅ AA |
| `zinc-600` (#52525b) on white | 7.7 : 1 | ✅ AAA（原型 `--muted` 使用此值） |
| `zinc-500` (#71717a) on white | 4.8 : 1 | ✅ AA（仅用于次级描述，不用于关键正文） |
| `zinc-400` on white | 3.3 : 1 | ⚠️ 仅用于装饰性文字（单位、小标签），禁止用于正文 |

> **核心规则**：关键信息（型号、参数值、说明文字）必须使用 `zinc-600`（#52525b，7.7:1）或更高对比度；`zinc-500`（4.8:1）仅限次级描述；`zinc-400`（3.3:1）仅限装饰文本。

---

## 2. 字体规范

### 2.1 字体家族

```css
--font-sans: var(--font-inter), ui-sans-serif, system-ui, -apple-system, sans-serif;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```

- **Sans-serif**: 所有界面文字，使用 Inter（项目引入）+ 系统字体回退
- **Monospace**: 技术参数展示（CPU、RAM、速度等），使用系统等宽字体

### 2.2 字重体系

| 字重 | Tailwind 类 | 用途 |
|------|------------|------|
| 400 | `font-normal` | 描述文字，正文段落 |
| 500 | `font-medium` | 导航链接，操作按钮 |
| 600 | `font-semibold` | 小标签，CTA 按钮 |
| 700 | `font-bold` | 卡片标题，Section 标题 |
| 800 | `font-extrabold` | Hero 标题，统计数据，Logo |

### 2.3 字号体系

| 场景 | 字号 | Tailwind 类 |
|------|------|-------------|
| Hero 主标题 | `64px` / `56px` / `48px` | `text-4xl` ~ `text-7xl` |
| Section 标题 | `30px` / `24px` | `text-2xl` ~ `text-4xl` |
| 卡片标题 | `16px` / `18px` | `text-base` ~ `text-lg` |
| 正文/描述 | `14px` / `16px` | `text-sm` ~ `text-base` |
| 导航链接 | `14px` | `text-sm` |
| 标签/徽章 | `11px` / `12px` | `text-xs` ~ `text-[11px]` |
| 移动端底部导航文字 | `10px` | `text-[10px]` |
| 数据值 (mono) | `12px` / `14px` | `text-xs` ~ `text-sm` |
| Display (Hero 超大标题) | `76px` / `1.02` | `text-6xl` ~ `text-7xl`（仅最后 1–2 词应用 `gradient-text`） |

> **字重使用建议**：`900/black` 用于 Hero 主标题与统计数据；`800/extra-bold` 用于 H1/H2 与卡片标题；`700/bold` 用于 H3、按钮文字、价格；`600/semibold` 用于链接与导航；`500/medium` 用于次级正文；`400/normal` 用于常规正文。移动端底部导航文字当前使用 `text-[10px]`，建议最小值不低于 `11px` 以保证可读性。

### 2.4 字间距

- Hero 标题和 Logo：`tracking-tight`（紧凑字间距）
- Section 标题：`tracking-tight`
- 其他文字：默认字间距

### 2.5 行高

- Hero 副标题/描述：`leading-relaxed`
- 正文段落：`leading-relaxed`
- 列表项：`leading-relaxed`
- 统计数据：默认行高

### 2.6 文字渲染优化

```css
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
```

---

## 3. 间距与布局规范

### 3.1 页面容器

```
统一类：.page-container（max-width: 80rem / 1280px，水平居中）
水平内边距：1rem (16px) / sm 1.5rem (24px) / lg 2rem (32px)
```

### 3.2 Section 间距

| 设备 | Hero 区域 | 普通 Section |
|------|----------|-------------|
| Mobile | `py-16` | `py-12` |
| Tablet | `py-24` | `py-16` |
| Desktop | `py-32` | `py-16` |

### 3.3 组件内间距

| 组件 | 间距 |
|------|------|
| Header 高度 | `h-14` (mobile) / `h-16` (desktop) |
| Footer 内间距 | `py-10` / `py-12` |
| 卡片内间距 | `p-4` / `p-5` |
| 统计卡片内间距 | `p-4` / `p-6` |
| Feature 卡片内间距 | `p-6` / `p-8` |
| 按钮内间距 | `px-3 py-2` / `px-8 py-3.5` (CTA) |
| 移动端底部导航 | `h-14`, `px-2`, `gap-0.5` |

### 3.4 网格间距

| 场景 | 间距 |
|------|------|
| 路由器网格 | `gap-4` / `gap-5` / `gap-6` |
| Feature 网格 | `gap-6` / `gap-8` |
| 统计网格 | `gap-3` / `gap-4` / `gap-6` |
| 按钮组 | `gap-2` / `gap-3` / `gap-4` |

### 3.5 圆角体系

| 类型 | 值 | Tailwind 类 | 用途 |
|------|-----|-------------|------|
| 全圆角 | `9999px` | `rounded-full` | **CTA 按钮、徽章、Chip、操作按钮** |
| 大圆角 | `1rem` (16px) | `rounded-xl` | 规格卡片、规格表行、输入框 |
| 卡片圆角 | `1.5rem` (24px) | `rounded-2xl` | **路由器卡片、弹窗、Feature 卡片** |
| 超大圆角 | `2rem` (32px) | `rounded-3xl` | **QuickView 弹窗容器** |
| Logo 圆角 | `0.5rem` (8px) | `rounded-lg` | Header/Footer Logo 图标背景 |
| 分割线圆角 | `0.25rem` (4px) | `rounded` | Focus ring、小标签 |

> **核心规则**: CTA 按钮、操作按钮、徽章、Chip 等交互元素统一使用 `rounded-full`；内容卡片统一使用 `rounded-2xl`；弹窗容器使用 `rounded-3xl`。

---

## 4. 图标规范

### 4.1 图标库

使用 **Lucide React** (`lucide-react`) 作为图标库；静态原型 HTML 使用与 Lucide 同源路径的内联 SVG（内置 `ICONS` 映射 + `icon()` 渲染）。**严禁使用 emoji 作为 UI 图标**（如 ⚡ 📊 🛡️ ◐ 等）。

### 4.2 图标尺寸

| 场景 | 尺寸 | Tailwind 类 |
|------|------|-------------|
| 移动端底部导航 | `20px` | `h-5 w-5` |
| Header 操作按钮 | `20px` | `h-5 w-5` |
| 卡片操作按钮 | `16px` | `h-4 w-4` |
| Feature 图标 | `28px` / `40px` | `h-7 w-7` / `h-10 w-10` |
| 统计图标 | `24px` / `32px` | `h-6 w-6` |
| Toast 图标 | `20px` | `h-5 w-5` |
| 行内小图标 | `14px` | `h-3.5 w-3.5` |
| Logo 图标 | `20px` | `h-5 w-5` |

### 4.3 图标描边

- 默认描边宽度：`stroke-width="2"`（Lucide 默认）
- 装饰性大图标：`stroke-width="1.5"` 或 `stroke-width="1"`

### 4.4 图标颜色

- 跟随文字颜色（`currentColor`）
- Feature 图标使用品牌色/功能色
- 禁用/占位图标使用 `zinc-400`

---

## 5. 动效规范

### 5.1 基础动画

所有动画定义在 [app/globals.css](file:///workspace/app/globals.css)。

| 动画名 | 效果 | 时长 | 缓动 | 用途 |
|--------|------|------|------|------|
| `slideUp` | 从下 20px 滑入 + 淡入 | 0.5s | `ease-out` | Hero、主要内容入场 |
| `fadeIn` | 仅淡入 | 0.3s | `ease-out` | 次要内容入场 |
| `scaleIn` | 缩放 0.95→1 + 淡入 | 0.2s | `ease-out` | 弹窗、模态框 |
| `pageSlideUpFade` | 从下 16px 滑入 + 淡入 | 0.35s | `cubic-bezier(0.16, 1, 0.3, 1)` | 页面切换 |

### 5.2 Stagger 延迟

用于多元素渐进式入场。

| 类名 | 延迟 | 用途 |
|------|------|------|
| `stagger-1` | 0.05s | 第一个元素 |
| `stagger-2` | 0.1s | 第二个元素 |
| `stagger-3` | 0.15s | 第三个元素 |
| `stagger-4` | 0.2s | 第四个元素 |
| `stagger-5` | 0.25s | 第五个元素 |
| `stagger-6` | 0.3s | 第六个元素 |

### 5.3 悬停动画

| 组件 | 效果 | 时长 | 缓动 |
|------|------|------|------|
| 卡片 (`card-hover`) | `translateY(-2px)` + 阴影 | 0.3s | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 统计卡 (`stat-card`) | `translateY(-2px)` + 边框变色 + 阴影 | 0.3s | `cubic-bezier(0.4, 0, 0.2, 1)` |
| 导航链接 (`nav-link`) | 底部线条 0%→100% 宽度 | 0.2s | `ease` |
| 对比 Chip (`compare-chip`) | 背景渐变为品牌色 | 0.2s | `ease` |
| 图片 (`group-hover:scale-105`) | 缩放 1→1.05 | 0.3s | `duration-300` |
| 按钮 | 背景色变化 + 阴影 | 默认 | `transition-all` |
| CTA 按钮 | `scale-[0.98]` | 默认 | `active:` |

### 5.4 Toast 动画

| 动画 | 效果 | 时长 |
|------|------|------|
| `toast-enter` | 从右滑入 + 淡入 | 0.3s |
| `toast-exit` | 从右滑出 + 淡出 | 0.3s |

### 5.5 下拉菜单动画

| 状态 | 效果 |
|------|------|
| 隐藏 | `opacity: 0; visibility: hidden; translateY(-8px) scale(0.96)` |
| 显示 | `opacity: 1; visibility: visible; translateY(0) scale(1)` |
| 过渡 | 0.2s, `cubic-bezier(0.16, 1, 0.3, 1)` |

### 5.6 Modal 动画

| 状态 | 效果 |
|------|------|
| 隐藏 | `opacity: 0; visibility: hidden` |
| 遮罩显示 | `opacity: 1; visibility: visible` (0.25s) |
| 内容显示 | `scale(0.95) translateY(10px)` → `scale(1) translateY(0)` (0.3s) |

### 5.7 骨架屏动画

```css
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.skeleton {
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}
```

### 5.8 减少动效偏好

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 6. 磨砂玻璃效果

| 级别 | Tailwind 类 | 使用场景 |
|------|------------|----------|
| 轻量 | `bg-white/80 backdrop-blur-xl` | Header 初始状态 |
| 标准 | `bg-white/95 backdrop-blur-xl` | Header 滚动状态、弹窗遮罩 |
| 强力 | `bg-white/95 backdrop-blur-xl shadow-2xl` | 底部对比栏 |

深色模式对应：
- `bg-zinc-950/80 backdrop-blur-xl`
- `bg-zinc-950/95 backdrop-blur-xl`

> **核心规则**: 所有磨砂玻璃统一使用 `backdrop-blur-xl`，禁止使用 `backdrop-blur-md` 或其他变体。

---

## 7. 阴影系统

| Token | 值 | 用途 |
|-------|-----|------|
| `shadow-sm` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` | Logo 背景 |
| `shadow-md` | Header 滚动时添加 |
| `shadow-lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1)` | 下拉菜单、对比栏 |
| `shadow-xl` | 弹窗、移动端菜单 |
| `shadow-2xl` | 底部对比栏 |
| `shadow-brand-500/25` | Logo 品牌色阴影 |
| `shadow-brand-500/30` | 徽章、操作按钮 |

---

## 8. 背景装饰

### 8.1 点阵水印

```css
background-image: radial-gradient(circle, #059669 1px, transparent 1px);
background-size: 24px 24px;
opacity: 0.03 (light) / 0.04 (dark);
```

用于 Hero 区域背景。

### 8.2 渐变装饰环

```html
<div class="absolute top-12 right-12 h-64 w-64 rounded-full border-[6px] border-brand-400/20"></div>
```

用于 Hero 区域右上角装饰。使用多个不同尺寸的环形叠加。

### 8.3 径向渐变光晕

```css
radial-gradient(circle_at_30%_20%, rgba(5,150,105,0.08)_0%, transparent_50%)
```

用于 Hero 区域氛围光。

---

## 9. z-index 层级体系

| 层级 | 值 | 使用场景 |
|------|-----|----------|
| 基础 | 0 | 正常文档流 |
| 阴影/边框 | 10 | 卡片悬停阴影、分割线叠加 |
| 固定定位 | 20 | Header（`z-50` → `z-50` 保持）、回到顶部按钮（`z-30`） |
| 浮层 | 30 | 回到顶部按钮（`z-30`）、移动端菜单遮罩（`z-30`） |
| 移动端导航 | 40 | 移动端底部导航（`z-40`）、移动端菜单面板（`z-40`） |
| 固定浮层 | 50 | Header（`z-50`）、底部对比栏（`z-50`）、Toast 容器（`z-[100]`）、下拉菜单（`z-50`） |
| 弹窗 | 60 | QuickView 弹窗（`z-[60]`） |
| 最高级 | 100 | Toast 容器（`z-[100]`） |

> **核心规则**: 所有浮层组件使用 `z-50` 或更高值确保不被内容覆盖；Toast 使用最高层级 `z-[100]`。

---

## 10. 响应式断点

| 断点 | Tailwind | 视口宽度 | 用途 |
|------|----------|----------|------|
| sm | `sm:` | 640px | 手机横屏/小平板 |
| md | `md:` | 768px | 平板/导航切换点 |
| lg | `lg:` | 1024px | 桌面 |
| xl | `xl:` | 1280px | 大桌面 |

---

## 11. 安全区域（Safe Area）

用于适配 iPhone 刘海屏和底部指示条：

```css
.safe-top { padding-top: env(safe-area-inset-top); }
.safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
```

使用场景：
- 移动端底部导航栏：`safe-bottom`
- 底部对比栏：`safe-bottom`
- 移动端菜单：`top-14`（避开 Header）

---

## 12. 滚动条处理

```css
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar { display: none; }
```

使用场景：对比栏路由器列表、筛选标签横向滚动等需要隐藏滚动条的区域。
