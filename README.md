# RouterSpec

<p align="center">
  <a href="https://github.com/Sut/*/releases">
    <img src="https://img.shields.io/badge/version-v0.7.1-blue.svg" alt="版本">
  </a>
  <a href="https://github.com/Sut/*/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="许可证">
  </a>
  <a href="https://nextjs.org/">
    <img src="https://img.shields.io/badge/Next.js-15.4-black.svg" alt="Next.js">
  </a>
  <a href="https://tailwindcss.com/">
    <img src="https://img.shields.io/badge/Tailwind-4.1-38B2AC.svg" alt="Tailwind CSS">
  </a>
</p>

<div align="center">

**[English](README_EN.md)** · **[简体中文](README.md)**

</div>

---

## 关于

**RouterSpec** 是一个专业的路由器硬件参数查询与对比网站，提供详细的路由器硬件规格信息，支持 **103 款路由器**（涵盖 **15 个品牌**），具备横向对比、快速预览、筛选、排序和分页等功能。

---

## 功能特性

| 功能 | 说明 |
|------|------|
| 📋 **路由器列表** | 展示各类路由器，支持按品牌、WiFi 标准等筛选 |
| 🔍 **详细参数** | 展示 CPU、内存、闪存、无线芯片、端口配置、天线、协议、尺寸及重量等详细信息 |
| ⚖️ **对比功能** | 支持用户选择最多 4 款路由器进行参数对比 |
| ⭐ **用户评价** | 支持用户为路由器打分并撰写评论 |
| 👁️ **快速预览** | 在列表页提供模态框快速查看路由器核心参数 |
| 🔎 **搜索功能** | 筛选下拉框支持搜索功能 |
| 🌐 **国际化** | 支持英文和简体中文 |
| 📱 **响应式设计** | 适配桌面端和移动端 |

---

## 快速开始

### 前置要求

- Node.js 18+
- npm / yarn / pnpm

### 安装

```bash
# 克隆仓库
git clone https://github.com/Sut/routerspec.git
cd routerspec

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

### 构建生产版本

```bash
npm run build
npm run start
```

---

## 技术栈

| 类别 | 技术 |
|------|------|
| **框架** | Next.js 15.4.9 (App Router) |
| **样式** | Tailwind CSS 4.1.11 |
| **图标** | Lucide React 0.553.0 |
| **动画** | Motion 12.23.24 |
| **数据** | 本地 JSON（103 款路由器，15 个品牌） |
| **存储** | LocalStorage（用户评论及对比列表） |
| **工具类** | clsx, tailwind-merge, class-variance-authority |

---

## 支持的品牌

<div align="center">

| ASUS | H3C | Honor | Huawei | Linksys |
|:----:|:---:|:-----:|:------:|:-------:|
| Mercusys | MikroTik | Netgear | Redmi | Ruijie |
| TP-Link | Tenda | Ubiquiti | Xiaomi | ZTE |

</div>

---

## 项目结构

```
/workspace/
├── app/                          # Next.js App Router 页面
│   ├── page.tsx                  # 首页
│   ├── layout.tsx                # 根布局
│   ├── not-found.tsx             # 404 页面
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
│   ├── filter-dropdown.tsx       # 筛选下拉框
│   ├── sort-dropdown.tsx        # 排序下拉框
│   ├── quick-view-modal.tsx      # 快速预览模态框
│   ├── spec-table.tsx            # 规格展示表格
│   ├── reviews.tsx               # 用户评价组件
│   ├── comparison-bar.tsx        # 底部对比栏
│   ├── share-button.tsx          # 分享按钮
│   ├── language-switcher.tsx     # 语言切换
│   └── error-boundary.tsx        # 错误边界
├── context/                      # React Context
│   ├── comparison-context.tsx     # 对比列表状态管理
│   └── translation-context.tsx    # 国际化状态管理
├── docs/                         # 项目文档
│   ├── CODE_ORGANIZATION.md      # 代码组织说明
│   ├── RELEASE_PROCESS.md        # 发布流程
│   ├── TESTING_GUIDE.md          # 测试指南
│   └── changelog.md              # 变更日志
├── hooks/                        # 自定义 Hooks
│   ├── use-click-outside.ts      # 点击外部检测
│   ├── use-mobile.ts             # 移动端检测
│   └── use-share.ts              # 分享功能
├── lib/                          # 工具函数与数据
│   ├── data.ts                   # 路由器数据（1700+ 行）
│   ├── utils.ts                  # 工具函数
│   ├── translations.ts           # 翻译文件
│   ├── constants.ts              # 常量
│   ├── translations.ts           # 翻译文件
│   ├── storage.ts                # LocalStorage 抽象
│   └── types/                    # TypeScript 类型
│       └── router.ts             # 路由器类型
├── openspec/                     # 项目规范文档
│   ├── project.md                # 项目约定
│   ├── AGENTS.md                 # AI 助手说明
│   └── specs/                    # 功能规范
└── public/                       # 静态资源
    ├── prototype.html            # 高保真原型（桌面端+移动端）
    ├── data/routers.json         # 路由器数据
    └── images/                   # 图片资源
```

---

## 脚本命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint 检查 |
| `npm run clean` | 清理构建缓存 |

---

## 贡献

欢迎贡献！请随时提交 Pull Request。

---

## 许可证

本项目采用 MIT 许可证。

---

<p align="center">
  由 <a href="https://github.com/Sut">Sut</a> ❤️ 制作
</p>
