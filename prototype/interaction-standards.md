# RouterSpec 交互标准

> 版本: v0.13.56 | 更新时间: 2026-12-07

本文档定义了 RouterSpec 项目的交互标准，包括交互模式库、交互反馈规范、错误处理规范和空状态设计规范。

---

## 1. 交互模式库

### 1.1 导航交互

#### 桌面端导航

- **Hover**: 显示 60% 宽度的底部线条，颜色变为 `zinc-900`
- **Active**: 显示 100% 宽度的底部线条，颜色变为 `brand-600` (dark: `brand-400`)
- **Transition**: 线条宽度动画 0.2s ease

#### 移动端底部导航

- **Tap**: 图标和文字立即切换为品牌色
- **无 Hover 效果**（触摸设备）
- 激活状态通过 `active` 类标识

#### 移动端汉堡菜单

- **打开**: 菜单从 `max-h-0` 过渡到 `max-h-screen`，配合遮罩层
- **关闭**: 反向过渡 + 遮罩消失
- **点击遮罩**: 关闭菜单
- **点击菜单项**: 执行导航后自动关闭

### 1.2 搜索交互

- **Focus**: 搜索图标颜色从 `zinc-400` 变为 `brand-500`
- **输入**: 300ms 防抖过滤结果
- **Clear**: 清除按钮出现（有输入内容时）

### 1.3 筛选/排序交互

- **点击按钮**: 下拉菜单显示（0.2s 动画）
- **下拉菜单**: `opacity: 0 → 1`, `translateY(-8px) → 0`, `scale(0.96) → 1`
- **点击外部**: 关闭所有下拉菜单
- **选择选项**: 更新显示文本，关闭下拉

### 1.4 对比添加交互

#### 卡片添加按钮

1. **未选中**: 白色半透明背景 + 灰色图标
2. **Hover**: 品牌色背景 + 白色图标
3. **已选中**: 品牌色实心背景 + 白色 ✓ 图标 + 品牌色阴影
4. **点击**: 触发 Toast 提示（成功/警告）

#### 底部对比栏

- **添加**: Chip 从右侧滑入
- **移除**: Chip 从左侧滑出
- **清空**: 所有 Chip 同时消失，对比栏隐藏
- **数字**: 实时更新 `N/4`

### 1.5 弹窗交互

#### 打开

1. 遮罩层淡入 (0.25s)
2. 内容从 `scale(0.95) translateY(10px)` 动画到 `scale(1) translateY(0)` (0.3s)
3. 禁止背景滚动 (`body overflow: hidden`)

#### 关闭

1. 点击遮罩区域关闭
2. 点击关闭按钮关闭
3. 按 Escape 键关闭
4. 内容反向动画 (0.25s) → 隐藏

### 1.6 Toast 交互

#### 触发

- **添加对比**: `success` 提示
- **移除对比**: `info` 提示
- **超出限制**: `warning` 提示（最多 4 款）
- **网络错误**: `error` 提示

#### 显示

- 从右上角滑入 (0.3s)
- 自动消失（根据类型 2.5s ~ 5s）
- 可手动点击关闭按钮提前关闭

### 1.7 页面切换交互

- **路由切换**: 页面从下 16px 滑入 + 淡入 (0.35s)
- **滚动到顶部**: `window.scrollTo({ top: 0, behavior: 'smooth' })`
- **返回按钮**: 返回上一页，保持滚动位置

### 1.8 卡片悬停交互

#### 路由器卡片

- **图片**: 缩放 1→1.05 (0.3s)
- **操作按钮**: 移动端始终显示，桌面端 hover 时显示
- **"查看详情"文字**: hover 时 opacity 0→1
- **卡片整体**: `translateY(-2px)` + 阴影加深

#### 统计卡片

- **边框**: 变为 `rgba(5, 150, 105, 0.4)`
- **阴影**: 品牌色阴影 `0 4px 20px rgba(5, 150, 105, 0.1)`
- **位移**: `translateY(-2px)`

### 1.9 分页交互

- **页码按钮**: hover 背景变色
- **当前页**: 品牌色背景 + 下方圆点标识
- **禁用**: 40% 透明度 + `cursor-not-allowed`
- **点击**: 页面切换，滚动到顶部

### 1.10 回到顶部按钮（仅原型，代码未实现）

- **显示条件**: 滚动超过 600px
- **隐藏**: 滚动小于 600px
- **过渡**: `opacity: 0 → 1`, `translateY(16px) → 0`
- **点击**: `window.scrollTo({ top: 0, behavior: 'smooth' })`

---

## 2. 交互反馈规范

### 2.1 视觉反馈

| 交互 | 反馈 |
|------|------|
| 按钮点击 | `active:scale-[0.98]` 轻微缩小 |
| 按钮悬停 | 背景色变化 + 阴影 |
| 卡片悬停 | 位移 + 阴影 |
| 链接悬停 | 文字变色 |
| 输入框聚焦 | 边框变色 + 光环 |
| 图标悬停 | `hover:scale-110` 轻微放大 |

### 2.2 状态指示

| 状态 | 视觉表现 |
|------|----------|
| 加载中 | 骨架屏（shimmer 动画） |
| 加载完成 | 内容淡入 |
| 操作成功 | 绿色 Toast |
| 操作失败 | 红色 Toast |
| 警告 | 琥珀色 Toast |
| 信息 | 蓝色 Toast |

### 2.3 焦点管理

```css
*:focus-visible {
  outline: 2px solid #059669;
  outline-offset: 2px;
  border-radius: 4px;
}
```

- 仅键盘导航时显示焦点环
- 使用 `:focus-visible` 而非 `:focus`
- 鼠标点击不触发焦点环

### 2.4 触摸反馈

```css
* { -webkit-tap-highlight-color: transparent; }
```

- 禁用默认的蓝色高亮
- 使用自定义的 active 状态反馈
- 所有交互元素使用 `touch-target` 类确保 ≥ 44px

### 2.5 安全区域

```css
.safe-bottom { padding-bottom: env(safe-area-inset-bottom, 0px); }
.safe-top { padding-top: env(safe-area-inset-top, 0px); }
```

- Header 使用 `safe-top`
- 底部导航和对比栏使用 `safe-bottom`

---

## 3. 错误处理规范

### 3.1 组件级错误（ErrorBoundary）

```
+----------------------------------+
| [⚠️ 图标区]                      |
| 出了点问题                        |
| 描述文字                          |
|                                  |
| [错误详情框]                      |
| Error: Component rendering failed |
|                                  |
| [刷新页面] [返回首页]             |
+----------------------------------+
```

| 属性 | 值 |
|------|-----|
| 图标区 | `w-36 h-36 rounded-full bg-gradient-to-br from-red-100 to-orange-100` |
| 图标颜色 | `text-red-500` |
| 标题 | `text-3xl sm:text-4xl font-extrabold` |
| 错误详情 | `bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4` |
| 刷新按钮 | `rounded-full bg-red-600 hover:bg-red-500` |
| 返回按钮 | `rounded-full border border-zinc-200 dark:border-zinc-700` |

### 3.2 全局错误处理

- ErrorBoundary 包裹整个应用
- 捕获渲染错误并展示友好错误页面
- 保留错误详情（开发环境）
- 提供刷新和返回操作

### 3.3 网络错误

| 场景 | 处理 |
|------|------|
| 数据加载失败 | Toast `error` 提示 + 骨架屏保持 |
| 图片加载失败 | 使用 SVG 占位图标 |
| API 超时 | Toast `error` 提示 + 重试按钮 |

### 3.4 表单错误

| 场景 | 处理 |
|------|------|
| 输入验证失败 | 输入框边框变红色 |
| 提交失败 | Toast `error` 提示 |
| 字段为空 | 占位符提示 |

---

## 4. 空状态设计规范

### 4.1 对比页空状态

```
+----------------------------------+
|                                  |
|      [大图标区 128×128]          |
|                                  |
|    还没有选择路由器               |
|    选择最多 4 款路由器进行...     |
|                                  |
| [快速添加按钮组]                  |
|                                  |
| [浏览路由器 CTA]                  |
+----------------------------------+
```

| 属性 | 值 |
|------|-----|
| 垂直间距 | `py-16 sm:py-24` |
| 图标区 | `w-32 h-32 sm:w-36 sm:h-36 mx-auto rounded-full` |
| 图标背景 | `bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700` |
| 图标尺寸 | `w-14 h-14 sm:w-16 sm:h-16` |
| 图标颜色 | `text-zinc-300 dark:text-zinc-600` |
| 标题 | `text-xl sm:text-2xl font-bold tracking-tight` |
| 描述 | `text-sm text-zinc-500 max-w-md mx-auto leading-relaxed font-normal` |
| 快速添加按钮 | `rounded-xl` + 品牌色背景 + 半透明边框 |
| CTA 按钮 | `rounded-full bg-brand-600` |

### 4.2 搜索结果空状态

```
+----------------------------------+
|      [🔍 图标]                   |
|    未找到匹配的路由器             |
|    尝试调整搜索词或筛选条件       |
|    [清除筛选]                    |
+----------------------------------+
```

| 属性 | 值 |
|------|-----|
| 垂直间距 | `py-16` |
| 图标 | `w-16 h-16 text-zinc-300` |
| 标题 | `text-xl font-bold` |
| 描述 | `text-sm text-zinc-500` |
| 操作 | 文字按钮 `text-brand-600` |

### 4.3 评价空状态

```
+----------------------------------+
|    暂无评价                       |
|    成为第一个评价此产品的人       |
|    [撰写评价]                    |
+----------------------------------+
```

### 4.4 空状态设计原则

1. **图标**: 使用大尺寸、低对比度的占位图标，营造友好氛围
2. **标题**: 简洁明了，说明当前状态
3. **描述**: 提供有用的引导信息
4. **操作**: 提供明确的下一步操作入口
5. **避免**: 不使用红色警告色，不展示技术错误码
6. **快速填充**: 在对比页空状态提供快速添加示例按钮

---

## 5. 加载状态规范（仅原型，代码未实现骨架屏）

### 5.1 骨架屏

```css
.skeleton {
  background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  border-radius: 0.5rem;
}

.dark .skeleton {
  background: linear-gradient(90deg, #3f3f46 25%, #52525b 50%, #3f3f46 75%);
}
```

### 5.2 骨架屏使用场景

| 场景 | 骨架屏布局 |
|------|-----------|
| 路由器卡片 | 图片区（灰色块）+ 标题（短线）+ 参数（2 条短线） |
| 详情页 | 大图（灰色块）+ 标题（短线）+ 规格表（多行） |
| 规格表格 | 每行左侧标签（短线）+ 右侧值（短线） |

### 5.3 加载策略

1. **首屏内容**: 静态数据直接渲染；骨架屏仅用于原型评审
2. **图片**: 使用 `next/image` 渐进式加载
3. **非首屏组件**: 使用 `next/dynamic` 懒加载

---

## 6. 键盘导航规范

### 6.1 Tab 顺序

1. Skip to content 链接（首个聚焦元素）
2. Header Logo
3. 导航链接
4. Header 设置按钮（内含外观/语言分段控件）
5. 主内容区域
6. Footer 链接

### 6.2 快捷键

| 按键 | 功能 |
|------|------|
| Escape | 关闭弹窗/下拉菜单/移动端菜单 |
| Enter | 激活当前聚焦元素 |
| Space | 激活当前聚焦元素（按钮） |
| Tab | 下一个可聚焦元素 |
| Shift+Tab | 上一个可聚焦元素 |

### 6.3 弹窗键盘导航

- 打开时：聚焦第一个可交互元素
- Tab 时：在弹窗内循环（Focus Trap）
- Escape：关闭弹窗，焦点返回触发元素

---

## 7. 页面过渡规范

### 7.1 原型 SPA 页面切换

```css
.page { display: none; }
.page.active {
  display: block;
  animation: pageSlideUpFade 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes pageSlideUpFade {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### 7.2 Next.js 路由过渡

- 使用 Next.js App Router 默认过渡
- 页面加载时显示骨架屏
- 加载完成后淡入内容
