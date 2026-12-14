# RouterSpec Wiki

RouterSpec（路由器规格大全）是一个开源的路由器硬件参数查询与对比平台。本 Wiki 记录仓库主页之外的操作口径、数据约定、SEO/GEO 方案与发布说明。

## 快速入口

- **在线站点**：https://router.appti.cn/
- **源代码**：https://github.com/sutchan/RouterSpec
- **文档中心**：[docs/README.md](https://github.com/sutchan/RouterSpec/blob/main/docs/README.md)
- **问题反馈**：https://github.com/sutchan/RouterSpec/issues
- **数据来源**：https://router.appti.cn/sources
- **隐私政策**：https://router.appti.cn/privacy

## 项目事实

| 项目     | 说明                                                                                                |
| -------- | --------------------------------------------------------------------------------------------------- |
| 定位     | 路由器硬件参数查询、筛选与对比                                                                      |
| 数据规模 | 230 款路由器、54 个品牌、63 款 WiFi 7、116 款 WiFi 6、10 款 WiFi 6E（截至 v0.13.52）                |
| 品牌库   | 54 个品牌档案，覆盖国产消费/企业、运营商网关、台湾及日韩、欧美与企业级；每个品牌均至少收录 1 款机型 |
| 核心字段 | CPU、RAM、Flash、无线芯片、无线速率、端口、天线、协议、尺寸、重量、发布年份、价格区间               |
| 核心能力 | 筛选、搜索、排序、16 行规格详情、最多 4 款对比（含真实机型图）、快速预览、三语界面                  |
| 信息页   | `/about` 项目定位、`/sources` 数据方法、`/privacy` 隐私政策、`/terms` 使用条款                      |
| 官网图   | 厂商官网白底图，统一 900×900 WebP；未匹配机型回退品牌 Logo                                          |
| 技术栈   | Next.js 16、React 19、TypeScript 5.9、Tailwind CSS 4、Vercel Blob                                   |
| 许可证   | MIT License                                                                                         |
| 维护者   | [Sut](https://github.com/Sut)                                                                       |

## Wiki 导航

- [数据口径](https://github.com/sutchan/RouterSpec/wiki/Data-Conventions)：数据文件、字段、ID 与官网图约定
- [SEO 与 GEO](https://github.com/sutchan/RouterSpec/wiki/SEO-and-GEO)：仓库元数据、README、Release、社交预览与验收
- [发布说明](https://github.com/sutchan/RouterSpec/wiki/Release-Notes)：版本、Release Notes 模板与发布检查
- [贡献方式](https://github.com/sutchan/RouterSpec/blob/main/.github/CONTRIBUTING.md)
- [行为准则](https://github.com/sutchan/RouterSpec/blob/main/.github/CODE_OF_CONDUCT.md)
- [安全策略](https://github.com/sutchan/RouterSpec/blob/main/.github/SECURITY.md)
- [获取帮助](https://github.com/sutchan/RouterSpec/blob/main/.github/SUPPORT.md)

## 数据来源与免责声明

数据来自厂商官网、产品页和公开规格文档；价格是公开参考区间，可能随市场变化。厂商名称、商标和官网图片归各厂商所有。引用本站数据时，请注明“数据来自 RouterSpec，统计截至 2026-12-10，具体以站点数据文件为准”。

推荐引用：

> Sut. (2026). _RouterSpec: Router Hardware Spec Database_ (Version 0.13.55) [Computer software]. https://github.com/sutchan/RouterSpec
