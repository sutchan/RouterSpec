# RouterSpec

<p align="center">
  <a href="https://github.com/Sut/*/releases">
    <img src="https://img.shields.io/badge/version-v0.13.4-blue.svg" alt="版本">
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

### 📱 响应式设计
- 桌面端、平板、移动端完美适配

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

---

## 贡献

欢迎提交 Issue 和 Pull Request！

---

## 变更记录

完整版本变更记录见 [CHANGELOG.md](./CHANGELOG.md)。

当前版本 **v0.13.3**：为每个品牌生成离线可用的本地主图 SVG（`public/images/routers/`），补全 `router-images.ts` 品牌回退映射覆盖全部 15 个品牌，消除 8 个品牌（H3C/ZTE/Honor/Mercusys/Tenda/Ruijie/Ubiquiti/MikroTik）落到占位图的问题。

---

## 许可证

MIT License

---

<p align="center">
  由 <a href="https://github.com/Sut">Sut</a> ❤️ 制作
</p>
