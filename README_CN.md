<div align="center">
<img width="1200" height="475" alt="RouterSpec Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# RouterSpec - 路由器硬件参数查询与对比网站

一个专业的路由器硬件参数查询与对比网站，提供详细的路由器硬件规格信息，支持 83 款路由器（涵盖 15 个品牌）进行横向对比，并具备快速预览、筛选、排序和分页功能。

[English](README.md) | **简体中文**

## 功能特性

- 📋 **路由器列表**: 展示各类路由器，支持按品牌、WiFi标准等筛选
- 🔍 **详细参数**: 展示路由器的CPU、内存、闪存、无线芯片、端口配置、天线、协议、尺寸及重量等详细信息
- ⚖️ **对比功能**: 支持用户选择最多4款路由器进行参数对比
- ⭐ **用户评价**: 支持用户为路由器打分并撰写评论
- 👁️ **快速预览**: 在列表页提供模态框快速查看路由器核心参数
- 🔎 **搜索功能**: 筛选下拉框支持搜索功能
- 🌐 **国际化**: 支持英文和简体中文
- 📱 **响应式设计**: 适配桌面端和移动端

## 快速开始

**前置要求:** Node.js

1. 安装依赖:
   `npm install`
2. 运行开发服务器:
   `npm run dev`
3. 构建生产版本:
   `npm run build`

## 技术栈

- **框架**: Next.js 15.4.9 (App Router)
- **样式**: Tailwind CSS 4.1.11
- **图标**: Lucide React 0.553.0
- **数据**: 本地 JSON 数据（83 款路由器，15 个品牌）
- **存储**: LocalStorage (用户评论及对比列表)
- **动画**: Motion 12.23.24
- **工具类**: clsx, tailwind-merge, class-variance-authority

## 项目结构

```
app/             # Next.js App Router 页面
components/     # React 组件
lib/             # 工具函数、数据、类型定义、常量
  ├── types/    # TypeScript 类型定义
  └── i18n/     # 国际化模块
context/         # React Context（对比列表、翻译）
hooks/           # 自定义 Hooks
openspec/        # 项目文档
public/          # 静态资源
```

## 支持的品牌

ASUS, H3C, Honor, Huawei, Linksys, Mercusys, MikroTik, Netgear, Redmi, Ruijie, TP-Link, Tenda, Ubiquiti, Xiaomi, ZTE

## 脚本命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint 检查 |
