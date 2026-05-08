<div align="center">
<img width="1200" height="475" alt="RouterSpec Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# RouterSpec - 路由器硬件参数查询与对比网站

一个专业的路由器硬件参数查询与对比网站，提供详细的路由器硬件规格信息，支持 83 款路由器（涵盖 15 个品牌）进行横向对比，并具备快速预览、筛选、排序和分页功能。

[English](./README.md) | **简体中文**

## 功能特性

- 📋 **路由器列表**: 展示各类路由器，支持按品牌、WiFi标准等筛选
- 🔍 **详细参数**: 展示路由器的CPU、内存、闪存、无线芯片、端口配置等详细信息
- ⚖️ **对比功能**: 支持用户选择最多4款路由器进行参数对比
- ⭐ **用户评价**: 支持用户为路由器打分并撰写评论
- 👁️ **快速预览**: 在列表页提供模态框快速查看路由器核心参数
- 🔎 **搜索功能**: 筛选下拉框支持搜索功能
- 📱 **响应式设计**: 适配桌面端和移动端

## 运行项目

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
- **数据**: 本地 JSON 数据模拟，支持 83 款路由器（涵盖 15 个品牌）
- **存储**: LocalStorage (用于保存用户评论及对比列表)
- **动画**: Motion 12.23.24

## 项目结构

- `app/`: 页面路由
- `components/`: UI 组件
- `lib/`: 工具函数与数据源
- `context/`: 全局状态管理
- `hooks/`: 自定义 Hooks
- `openspec/`: 项目文档
