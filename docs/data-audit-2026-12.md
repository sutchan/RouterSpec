# RouterSpec 机型数据审计（2026-12）

> 审计日期：2026-12-12　|　基线：v0.13.51（222 款 / 54 品牌）　|　审计后：v0.13.52（230 款 / 54 品牌）
>
> 数据源：[`data/routers.json`](../data/routers.json)；索引：[`public/data/routers.index.json`](../public/data/routers.index.json)；图片映射：[`docs/router-images.md`](./router-images.md)。

## 1. 审计范围与方法

本轮不再只扩充数量，而是同时检查数据的**可计算性、标准标注和来源可追溯性**：

1. 统计总量、品牌数、年份分布、WiFi 标准分布与图片覆盖。
2. 校验 `wireless_speed_mbps` 与展示文本是否一致，`ram_mb` 与内存文本是否一致。
3. 逐条检查值为 `N/A` 的核心字段，并区分「官方未公布」与「数据漏填」。
4. 检查无 WiFi 的有线路由/网关是否被错误标成 WiFi 5。
5. 为 2025–2026 年代表机型补充官方规格与可访问的产品页。
6. 新增自动化测试，防止同类错误再次进入数据。

## 2. 审计前发现的问题

| 类型                | 数量 | 具体问题                                                                               |
| ------------------- | ---: | -------------------------------------------------------------------------------------- |
| 无线速率数值错误    |    3 | Archer BE230 写 23000、Xiaomi BE3600 2.5G 写 7000、Halo H25BE 写 5000，实际均为 BE3600 |
| 内存数值错误        |    1 | ZTE 问天 BE7200 Pro+ 文本为 1GB，`ram_mb` 却是 512                                     |
| 有线路由误标 WiFi 5 |    3 | Ubiquiti UDM Pro、MikroTik RB5009、Ruijie RG-EG210G 均无内置 WiFi                      |
| 无线速率数值缺失    |    1 | ASUS RT-AXE7800 有 AXE7800 文本，但没有 `wireless_speed_mbps`                          |
| 核心字段占位符      |    5 | 使用 `N/A`，无法区分「无此能力」与「官方未公布」                                       |
| 2025–2026 覆盖偏少  |    — | 审计前仅 2025 年 2 款、2026 年 9 款                                                    |

## 3. 本轮已完成的修正

- 3 条无线速率数值改为 3600；ZTE 内存数值改为 1024；ASUS RT-AXE7800 补为 7800。
- 3 款有线路由/网关改为 `wifi_standard: 无`、`wireless_speed: 无`、`wireless_speed_mbps: 0`，并重写描述，避免在 WiFi 5 筛选结果里出现。
- 5 条 `N/A` 改为「官方未公布」或「无」，前端不再展示无意义的占位符。
- 新增 6 条数据完整性测试，覆盖 ID 唯一性、年份一致、标准枚举、数值与文本一致、链接与图片格式。

## 3.1 第二轮外部核验修正（v0.13.54，2026-12-12）

首轮之外，逐条对照厂商官网/官方规格书复核，确认并修正以下不一致；未公布的内存、重量等不再猜测，统一写「官方未公布」。

| 机型                                   | 修正内容                                                                                                  |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Acer Connect Ovia T520                 | 1×2.5G WAN + 3×2.5G LAN，512MB DDR4；原写 1G 端口、DDR3L                                                  |
| Cudy WR5000                            | 4 根固定天线（5GHz 3T3R + 2.4GHz 2T2R）；原写 5 根                                                        |
| Keenetic Titan SE                      | 10 根内置天线、USB 3.2 + USB 2.0；补 DSL 与 M.2 2280                                                      |
| Xiaomi Router BE3600 2.5G              | 四核 1.1GHz、256MB、1×2.5G + 3×1G、4 天线、209.98×40.95×219.83mm；原描述误写成 BE7000T                    |
| Mercusys Halo H25BE                    | BE3600、3×1G、128×81.3×83.7mm、2025-06；原描述误写成 Halo BE25/BE5000                                     |
| ZTE 问天 BE7200 Pro+                   | 1GB、1376+5765（标称 7141）、8 天线、2×2.5G + 3×1G + USB；原描述误写成 Pro/512MB                          |
| TP-Link TL-7DR6460                     | 574+5765（标称 6338Mbps）；原写 576+5764                                                                  |
| TP-Link Archer GE800                   | 8 天线、292×207×224mm，补 10G Combo 与 USB；原描述误写成 Archer BE19000                                   |
| TP-Link Archer BE230                   | 1×2.5G WAN + 1×2.5G LAN + 3×1G + USB，4 天线；原 `port_specs` 写成 1×10G + 4×2.5G                         |
| TP-Link Archer BE3600                  | BE3600（688+2882）、1×2.5G WAN + 1×2.5G LAN + 3×1G + USB、4 天线；原写 574+2402+684 且只写 1×2.5G         |
| TP-Link Archer BE550                   | BE9300（574+2880+5760）、1×2.5G WAN + 4×2.5G LAN + USB、6 天线、76×231×203mm、1.11kg；原写 BE6500/4×1G    |
| TP-Link Archer BE900                   | BE24000 四频（1376+5760+5760+11520）、双 10G + 4×2.5G + 1×1G + USB 3.0/2.0、12 天线、96×302×262.5mm       |
| TP-Link Deco BE65                      | BE11000（688+4324+5765）、4×2.5G + USB、4 天线、107.5×107.5×176mm；原写 574+2402+4323/3×2.5G              |
| TP-Link Deco BE75                      | BE17000（688+4320+11520）、1×10G Combo + 1×2.5G + 1×1G、8 天线、118×118×198mm；原写 BE19000               |
| TP-Link Deco BE85                      | BE22000（1376+8640+11520）、1×10G Combo + 1×10G + 2×2.5G + USB、8 天线、128×128×236mm；原写 14400/12 天线 |
| Tenda AX12                             | AX3000、128MB、双核 1.2GHz、4×1G；原写成 AX1500/256MB                                                     |
| Xiaomi Mi Router 4A                    | 1×100M WAN + 2×100M LAN、MT7628DA 580MHz；原端口误写 2.5G/千兆                                            |
| Mercusys AC12                          | 1×100M WAN + 3×100M LAN，features 改访客网络/WPA3/IPv6；原写 2.5G 且误用 MiWiFi                           |
| Zyxel AX7501-B0                        | 双频 AX6000（1148+4804）、8 天线、10G SFP+ + 10G LAN + 4×1G + FXS + USB；原写三频                         |
| Ubiquiti U7 Pro Max                    | 2.5G PoE 口，明确为企业级无线 AP；原 features 误写 10G Port、描述称路由器                                 |
| Netgear RS700S                         | 删除与 `netgear-nighthawk-rs700s` 重复的旧记录，保留 `netgear-rs700s`，图片映射迁移                       |
| Netgear RS600                          | 新增 BE18000、四核 2.0GHz、2GB + 512MB、双 10G + 3×1G + USB、8 天线、257.5×101.6×150mm、1.24kg            |
| MikroTik 全系                          | 移除无官方依据的「微客」，品牌显示与 6 条描述统一为 MikroTik                                              |
| RB5009 / hAP ac3 / N60 Pro / Archer C7 | 补全漏写的 USB 与端口规格；修复 `1x 2.5G...` 等占位文本                                                   |

## 4. 新增机型（8 款）

| 年份 | 品牌    | 机型               | 关键规格                                                | 官方产品页                                                                                                               |
| ---- | ------- | ------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 2026 | Xiaomi  | Router BE19000 Pro | 三频 BE19000、2×10G + 4×2.5G、M.2 NVMe、2GB 内存        | [小米全球官网](https://www.mi.com/global/product/xiaomi-router-be19000-pro/)                                             |
| 2026 | Huawei  | Router X2 Pro      | 双频 BE3600、1×2.5G + 3×1G、256MB + 128MB、书本式机身   | [华为官网](https://consumer.huawei.com/cn/routers/x2-pro/specs/)                                                         |
| 2026 | TP-Link | Archer BE670       | 三频 BE12000、1×10G + 4×2.5G、6 天线                    | [TP-Link 官网](https://www.tp-link.com/en/home-networking/wifi-router/archer-be670/v1/)                                  |
| 2026 | TP-Link | TL-7DR7290         | 双频 BE7200、4×2.5G + 4×1G、1GB DDR4、10 颗 FEM         | [TP-Link 规格书](https://service.tp-link.com.cn/download/pdf/4190.pdf)                                                   |
| 2026 | ASUS    | ProArt PRT-BE5000  | 双频 BE5000、2×2.5G + 3×1G、1GB + 128MB、5 内置天线     | [ASUS 规格页](https://www.asus.com/bt/networking-iot-servers/wifi-routers/all-series/proart-router-prt-be5000/techspec/) |
| 2025 | TP-Link | Archer BE9700      | 三频 BE9700、1×10G + 4×2.5G、USB 3.0                    | [TP-Link 官网](https://www.tp-link.com/us/home-networking/wifi-router/archer-be9700/)                                    |
| 2025 | ASUS    | RT-BE9700          | 三频 BE9700、1×10G + 4×2.5G、1GB + 256MB                | [ASUS 商店](https://shop.asus.com/us/90ig0950-ma1a4v-asus-rt-be9700.html)                                                |
| 2024 | Netgear | Nighthawk RS700S   | 三频 BE19000、1×10G WAN + 1×10G LAN + 4×1G、2GB + 512MB | [NETGEAR 官网](https://www.netgear.com/home/wifi/routers/rs700s/)                                                        |

8 个产品页均于 2026-12-12 实际请求验证，返回 HTTP 200。新增机型暂无核实白底实拍图，继续回退品牌 Logo。

补充：v0.13.54 复验时发现 `netgear-nighthawk-rs700s` 是与 RS700S 同名的重复旧记录，已删除并用 `netgear-rs600` 替换该条目；总数仍为 230，`netgear-rs700s` 保留正确记录与机型图。

## 5. 审计后指标

| 指标              |           v0.13.51 |           v0.13.52 | 变化               |
| ----------------- | -----------------: | -----------------: | ------------------ |
| 机型总数          |                222 |                230 | +8                 |
| 品牌数            |                 54 |                 54 | 0                  |
| 2020 年及以后机型 | 192 / 222（86.5%） | 199 / 230（86.5%） | +7                 |
| WiFi 7            |                 55 |                 63 | +8                 |
| WiFi 6E           |                 10 |                 10 | 0                  |
| WiFi 6            |                116 |                116 | 0                  |
| WiFi 5            |                 33 |                 30 | −3（纠正误标）     |
| 无 WiFi           |                  8 |                 11 | +3（纠正误标）     |
| 真实机型图        | 136 / 222（61.3%） | 136 / 230（59.1%） | 分母增加，分子未变 |

年份分布：2015–2019 共 31 款，2020 年 48 款、2021 年 32 款、2022 年 43 款、2023 年 18 款、2024 年 40 款、2025 年 4 款、2026 年 14 款。

## 6. 仍需处理的问题（按优先级）

| 优先级 | 问题                         |                      当前量 | 建议                                                                                                     |
| ------ | ---------------------------- | --------------------------: | -------------------------------------------------------------------------------------------------------- |
| P1     | 产品链接只指向品牌首页       |                   170 / 230 | 逐品牌替换为具体机型页，优先 TP-Link、小米、ASUS、Netgear 头部机型                                       |
| P1     | 缺少真实白底图               |                    94 / 230 | 按 [`docs/router-images.md`](./router-images.md) 的验收标准继续从官网/授权零售补图，不用近似型号或 AI 图 |
| P2     | 缺少尺寸或重量               |                     66 / 71 | 优先补 2020 年后的主流家用机型；企业设备可保留「官方未公布」                                             |
| P2     | 官方未公布 CPU / 内存 / 闪存 |                18 / 14 / 20 | 优先找 FCC 内部照片、拆解与官方规格书；无法核实时保留文字说明                                            |
| P2     | 2025–2026 覆盖仍偏少         | 2025 年 4 款、2026 年 14 款 | 下一轮补 Asus RT-BE90U、TP-Link Archer BE260/Deco BE77、Tenda 泰山 BE3600 Ultra 等                       |
| P3     | 2023 年机型仅 18 款          |                          18 | 补 2023 年主流 WiFi 7 与 WiFi 6 机型，平衡年份分布                                                       |

## 7. 复验方式

```text
npm run build:data
npm test -- tests/lib/router-data.test.ts
npm run typecheck
npm run build
```

数据完整性测试会阻止以下回归：重复 ID、年份与发布日期不一致、非法 WiFi 标准、`N/A` 占位符、无线速率/内存数值与文本不一致、产品链接或图片路径格式错误。
