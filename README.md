# RouterSpec

<p align="center">
  <img src="public/logo.svg" alt="RouterSpec" width="320">
</p>

<p align="center">
  <a href="https://github.com/Sut/*/releases">
    <img src="https://img.shields.io/badge/version-v0.13.18-blue.svg" alt="版本">
  </a>
  <a href="https://github.com/Sut/*/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="许可证">
  </a>
</p>

---

## 简介

**RouterSpec** 是一个专业的路由器硬件参数查询与对比平台，帮助您快速了解各类路由器的配置差异，做出明智的购买决策。

平台收录了多款路由器（机型与品牌数量见 `public/data/routers.json`，由 `app/lib/data.ts` 动态计算），提供 50+ 项详细参数对比。

> 在线演示：[https://router.ewuse.com/](https://router.ewuse.com/)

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

### 🔗 分享与设置
- 一键分享：生成含当前对比选择的链接，自动附带站点地址，多环境可正确落地
- 应用设置：Header 齿轮入口可开启「商品型号主图」开关，开启后详情页与快速预览以品牌主图展示，关闭则回退中性占位图

---

## 支持的品牌

<p align="center">
  <img src="public/images/routers/asus.svg" alt="ASUS" height="40" title="ASUS">
  <img src="public/images/routers/h3c.svg" alt="H3C" height="40" title="H3C">
  <img src="public/images/routers/honor.svg" alt="Honor" height="40" title="Honor">
  <img src="public/images/routers/huawei.svg" alt="Huawei" height="40" title="Huawei">
  <img src="public/images/routers/linksys.svg" alt="Linksys" height="40" title="Linksys">
  <img src="public/images/routers/mercusys.svg" alt="Mercusys" height="40" title="Mercusys">
  <img src="public/images/routers/mikrotik.svg" alt="MikroTik" height="40" title="MikroTik">
  <img src="public/images/routers/netgear.svg" alt="Netgear" height="40" title="Netgear">
  <img src="public/images/routers/redmi.svg" alt="Redmi" height="40" title="Redmi">
  <img src="public/images/routers/ruijie.svg" alt="Ruijie" height="40" title="Ruijie">
  <img src="public/images/routers/tp-link.svg" alt="TP-Link" height="40" title="TP-Link">
  <img src="public/images/routers/tenda.svg" alt="Tenda" height="40" title="Tenda">
  <img src="public/images/routers/ubiquiti.svg" alt="Ubiquiti" height="40" title="Ubiquiti">
  <img src="public/images/routers/xiaomi.svg" alt="Xiaomi" height="40" title="Xiaomi">
  <img src="public/images/routers/zte.svg" alt="ZTE" height="40" title="ZTE">
</p>

---

## 快速开始

### 查看原型图

项目原型设计文件位于 `prototype/` 目录，可直接在浏览器中打开预览：

```bash
# 主高保真可交互原型（推荐）
open prototype/prototypes.html

# 组件库规范预览
open prototype/wireframes.html

```

原型图包含了完整的页面设计预览，包括桌面端和移动端的所有页面。设计规范详见 `prototype/design-system.md`、`prototype/component-library.md`、`prototype/interaction-standards.md`。

---

## 贡献

欢迎提交 Issue 和 Pull Request！

---

## 变更记录

完整版本变更记录见 [CHANGELOG.md](./CHANGELOG.md)。

当前版本 **v0.13.18**：`RouterSpec` 新增结构化数值字段 `ram_mb`/`wireless_speed_mbps`/`port_specs`(`PortSpec`)/`antennas_count`/`dimensions_mm`/`weight_g`，`scripts/struct-fields.cjs` 从文本字段批量解析（155 款覆盖率 ram_mb/port_specs/dimensions_mm/weight_g 100%，wireless_speed_mbps 97%、antennas_count 92% 因无 Wi-Fi/内置天线机型合理留空）；保留原文本字段兼容展示。

---

## 许可证

MIT License

---

<p align="center">
  由 <a href="https://github.com/Sut">Sut</a> ❤️ 制作
</p>
