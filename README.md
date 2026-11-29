# RouterSpec

<p align="center">
  <img src="public/logo.svg" alt="RouterSpec" width="320">
</p>

<p align="center">
  <a href="https://github.com/Sut">
    <img src="https://img.shields.io/badge/version-v0.13.25-blue.svg" alt="版本">
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-green.svg" alt="许可证">
  </a>
</p>

---

## 简介

**RouterSpec** 是一个专业的路由器硬件参数查询与对比平台，帮助您快速了解各类路由器的配置差异，做出明智的购买决策。

平台收录了多款路由器（机型与品牌数量见 `data/routers.json`，由 `app/lib/data.ts` 动态计算），详情页提供 16 行核心规格对比。

> 在线演示：[https://router.ewuse.com/](https://router.ewuse.com/)
>
> 完整文档：[docs/README.md](./docs/README.md)

---

## 核心功能

### 🔍 查询路由器

- 按品牌、WiFi 标准等条件筛选
- 搜索框快速定位目标型号
- 支持多种排序方式

### ⚖️ 参数对比

- 最多选择 4 款路由器同屏对比
- 16 行核心规格一目了然
- 底部对比栏随时查看已选产品

### 👁️ 快速预览

- 列表页直接查看核心参数
- 无需进入详情页即可了解关键信息

### ⭐ 用户评价

- 查看其他用户的使用反馈
- 支持 1-5 星评分

### 🌐 多语言支持

- 简体中文 / 繁體中文 / English

### 📱 响应式设计

- 桌面端、平板、移动端完美适配

### 🔗 分享与设置

- 一键分享：复制含当前对比选择的 `/compare?ids=` 链接与站点地址，接收方打开即自动加入对比
- 应用设置：Header 齿轮入口打开设置面板，统一配置「外观」（浅色/深色）、「语言」（中文/English）、「商品型号主图」、「默认排序」（日期/价格/型号）、「每页数量」（12/24/48）、「紧凑密度」、「减少动画」共 7 项，全部持久化至 LocalStorage 并由全局 CSS 生效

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

```bash
npm ci                 # 按锁文件安装依赖
npm run dev            # 本地开发
npm run lint           # ESLint
npm run lint:css       # Stylelint
npm run format:check   # Prettier 格式校验（生成物/原型/历史文档已在 .prettierignore 排除）
npm run format         # Prettier 自动格式化源码
npm run typecheck      # TypeScript 严格检查
npm run test:coverage  # 单元测试与覆盖率
npm run check:i18n     # 三语词条一致性校验（词条数以命令输出为准）
npm run lint:docs      # Markdown 相对链接有效性校验
npm run build:data     # 由 data/routers.json 生成客户端精简索引
npm run build          # 生产构建
```

> 站点域名由 `NEXT_PUBLIC_SITE_URL` 注入，默认 `https://router.ewuse.com`；版本号取自 `package.json`，页脚 build 编号由构建期生成。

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

欢迎提交 Issue 和 Pull Request！流程与门禁见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

---

## 变更记录

完整版本变更记录见 [CHANGELOG.md](./CHANGELOG.md)。

当前版本 **v0.13.25**：在 v0.13.24 的 hydration / SEO / 数据瘦身 / 三语 / CI 门禁基线上，补齐 App Router 错误边界与路由级错误重置、统一存储写入失败 Toast、将全量数据移出 `public/`、补三语 `hreflang`、增加 CSP Report-Only 与安全响应头、收敛规格表与面包屑重复定义、WiFi 标准改为数据驱动，并新增文档链接与 Prettier CI 门禁。i18n 词条数始终以 `npm run check:i18n` 输出为准。

---

## 许可证

MIT License

---

<p align="center">
  由 <a href="https://github.com/Sut">Sut</a> ❤️ 制作
</p>
