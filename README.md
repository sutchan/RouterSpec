# RouterSpec

<p align="center">
  <a href="https://github.com/Sut/*/releases">
    <img src="https://img.shields.io/badge/version-v0.10.0-blue.svg" alt="版本">
  </a>
  <a href="https://github.com/Sut/*/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="许可证">
  </a>
</p>

---

## 简介

**RouterSpec** 是一个专业的路由器硬件参数查询与对比平台，帮助您快速了解各类路由器的配置差异，做出明智的购买决策。

平台收录了 **103 款路由器**，涵盖 **15 个主流品牌**，提供 50+ 项详细参数对比。

---

## 核心功能

### 🔍 查询路由器
- 按品牌、WiFi 标准等条件筛选
- 搜索框快速定位目标型号
- 支持多种排序方式

### ⚖️ 参数对比
- 最多选择 4 款路由器同屏对比
- 50+ 项参数一目了然
- 底部对比栏随时查看已选产品

### 👁️ 快速预览
- 列表页直接查看核心参数
- 无需进入详情页即可了解关键信息

### ⭐ 用户评价
- 查看其他用户的使用反馈
- 支持 1-5 星评分

### 🌐 多语言支持
- 简体中文 / English
- 语言设置持久化保存

### 🌓 深色/浅色主题
- 支持深色模式和浅色模式切换
- 主题偏好持久化保存
- 自动检测系统主题

### 👁️ 快速预览
- 列表页快速查看核心参数
- 无需进入详情页即可了解关键信息

### 🍎 Apple 风格设计
- 极简主义设计，磨砂玻璃效果
- 流畅的动画过渡
- 品牌色系统（Emerald 色系）
- 响应式设计，完美适配桌面端、平板、移动端

### 📱 响应式设计
- 桌面端、平板、移动端完美适配
- 移动端专属导航和交互优化

---

## 支持的品牌

| ASUS | H3C | Honor | Huawei | Linksys |
|:----:|:---:|:-----:|:------:|:-------:|
| Mercusys | MikroTik | Netgear | Redmi | Ruijie |
| TP-Link | Tenda | Ubiquiti | Xiaomi | ZTE |

---

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 代码检查 |

### 查看原型图

项目原型设计文件位于 `prototype/prototype.html`，可直接在浏览器中打开预览：

```bash
open prototype/prototype.html
```

原型图包含了完整的页面设计预览，包括桌面端和移动端的所有页面。

---

## 技术栈

本项目基于 [Next.js](https://nextjs.org/) 构建，使用 [Tailwind CSS](https://tailwindcss.com/) 进行样式设计，数据存储采用本地 JSON 文件。

### 核心技术
- **框架**: Next.js 15.4.9 (App Router)
- **UI 库**: React 19.2.1
- **样式**: Tailwind CSS 4.1.11
- **图标**: Lucide React 0.553.0
- **动画**: Motion 12.23.24
- **语言**: TypeScript 5.9.3

### 设计特点
- Apple 风格设计系统
- 磨砂玻璃效果 (backdrop-blur)
- 品牌色系统 (brand-50 ~ brand-900)
- 渐进式动画 (slideUp, fadeIn, scaleIn + stagger)
- 深色/浅色主题支持

### 项目结构
```
app/                    # Next.js App Router 页面
  components/           # 可复用 UI 组件
  context/              # React Context 状态管理
  hooks/                # 自定义 Hooks
  lib/                  # 工具库与业务逻辑
  types/                # TypeScript 类型定义
openspec/               # OpenSpec 规范文档
prototype/              # 原型设计文档
public/                 # 静态资源
```

---

## 贡献

欢迎提交 Issue 和 Pull Request！

---

## 许可证

MIT License

---

<p align="center">
  由 <a href="https://github.com/Sut">Sut</a> ❤️ 制作
</p>
