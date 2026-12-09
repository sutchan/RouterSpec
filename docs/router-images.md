# Filename: docs/router-images.md

# Version: v0.13.42

# 路由器机型图：Vercel Blob 存储与真实产品图匹配

> 更新时间：2026-12-09
> 图片来源：品牌官网、官方新闻稿、品牌官方商店及授权零售平台的真实产品图（白底或透明底），按机型逐一匹配。
> 存储：Vercel Blob 公共存储，路径 `routers/{router.id}.webp`。

## 结论

- 映射中登记 **139 张**机型图，全部对应 `data/routers.json` 的 166 个型号；无孤儿映射。
- 覆盖率为 **139 / 166（83.7%）**；其余 27 个型号不伪造机型图：列表图台显示品牌 Logo（`public/images/brands/*.webp`），详情/快速预览同样回退品牌 Logo。
- 本轮新增 **16 张**真实白底图：Netgear 7、Linksys 2、Xiaomi 2、Redmi 1、Honor 1、Ruijie 3。
- 图片统一为 **900 × 900 白底 WebP（quality 84）**；透明底原图在导出时铺白，不做外观重绘。
- 前端在 **列表卡片、详情页、快速预览** 三处使用；列表为 5:4 产品图台（紧凑密度 16:9），详情/预览为 1:1 白底图。
- 机型图默认开启，用户仍可在设置中关闭 `showModelImage`。

## 存储与访问

| 项         | 值                                                        |
| ---------- | --------------------------------------------------------- |
| Blob Store | `router-spec-blob`                                        |
| Store ID   | `store_5go8QHoqyPOWGMzx`                                  |
| 访问级别   | Public                                                    |
| 区域       | IAD1                                                      |
| 公共域名   | `https://5go8qhoqypowgmzx.public.blob.vercel-storage.com` |
| 对象路径   | `/routers/{router.id}.webp`                               |

示例：

```text
https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/tp-link-archer-be900.webp
```

环境变量只写入本地 `.env.local`，不提交仓库：

```text
BLOB_STORE_ID=store_5go8QHoqyPOWGMzx
BLOB_READ_WRITE_TOKEN=***
```

## 代码接入

| 文件                                   | 作用                                                           |
| -------------------------------------- | -------------------------------------------------------------- |
| `app/lib/router-image-map.ts`          | 图片来源唯一映射：`router.id` → `{ url, site }`                |
| `app/lib/router-images.ts`             | `getRouterImage(id, brand)`；只读受控映射，未命中回退品牌 Logo |
| `app/components/router-card-media.tsx` | 列表卡片 5:4 白底产品图台，紧凑密度 16:9                       |
| `app/components/router-card.tsx`       | 列表卡片编排，按 `showModelImage` 选择机型图/占位图            |
| `app/components/router-card-specs.tsx` | 规格摘要：CPU / 内存 / 速率 / 闪存                             |
| `app/routers/[id]/router-hero.tsx`     | 详情页 1:1 白底画布，`object-contain`                          |
| `app/components/quick-view-modal.tsx`  | 快速预览 1:1 白底画布，`object-contain`                        |
| `app/lib/storage.ts`                   | `showModelImage` 默认开启                                      |
| `next.config.ts`                       | `images.remotePatterns` 放行 Blob 域名；CSP `img-src` 同步     |

`getRouterImage` 不接收任意外部 URL，只查询代码内登记的映射；未登记型号回退 `/images/brands/{slug}.webp`，品牌无 Logo 时再回退 `/images/placeholder-router.svg`。

## 覆盖明细

| 品牌     | 已匹配 / 总数 | 说明                                                                                         |
| -------- | ------------- | -------------------------------------------------------------------------------------------- |
| TP-Link  | 24 / 28       | 新增 Archer AX5400、AX7800；其余 4 个型号未找到可确认同型号白底图                            |
| ASUS     | 20 / 23       | 新增 RT-AC68U、ZenWiFi XT8、GT-AXE16000；其余 3 个型号无可靠候选                             |
| Netgear  | 17 / 19       | 新增 RS700、RS300、RAXE300、RAXE500、RBK752、RBK853、XR500；RB-EORS 两个疑似非标准型号仍缺图 |
| Huawei   | 11 / 11       | 新增 AX3 Pro、WS7200，全部机型已有图                                                         |
| H3C      | 5 / 5         | 新增 Magic BE18000、Magic R300                                                               |
| Mercusys | 4 / 5         | Halo BE25 官方详情页 404                                                                     |
| MikroTik | 6 / 6         | 官网 CDN 产品图                                                                              |
| Ubiquiti | 6 / 6         | 官网 CDN 产品图                                                                              |
| Linksys  | 6 / 8         | 新增 Hydra Pro 6E、Velop AC2200；MX8000、AX5600 与现有规格不一致，暂不登记                   |
| Xiaomi   | 14 / 16       | 新增 Mi Router AC2100、BE3600 Pro；AX5400、BE7000T 型号待核验                                |
| Redmi    | 6 / 8         | 新增 Redmi Router AC2100；BE5000 现有商品图为 Xiaomi 品牌，暂不登记                          |
| ZTE      | 0 / 7         | 官方图多为蓝底星空，非白底；新闻配图已剔除                                                   |
| Honor    | 4 / 5         | 新增路由 XD30（荣耀路由 4 Pro）；BE3 Pro 与华为同名产品冲突，暂不登记                        |
| Tenda    | 7 / 7         | 新增 AX1800、AX3000，全部机型已有图                                                          |
| Ruijie   | 3 / 6         | 新增 RG-EW3000GX Pro、RG-EW1800GX Pro、RG-EW3000GX 官方白底图                                |
| D-Link   | 2 / 2         | 新增 DPN-BE7212GR、C36 官网产品图                                                            |
| Acer     | 2 / 2         | 新增 Ovia T360、T520 官方新闻素材                                                            |
| Keenetic | 1 / 1         | 新增 Titan SE 官网产品图                                                                     |
| Cudy     | 1 / 1         | 官网产品页 429，改用官方 Shopify CDN 的 5000×5000 透明底产品图                               |
| **合计** | **139 / 166** | 139 个映射键全部命中数据；无孤儿映射                                                         |

## 本轮新增来源（含第三方平台）

| 来源                                | 用法                                                           | 覆盖型号                                              |
| ----------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------- |
| Netgear 官网产品页 + 授权零售商品图 | 官方产品页与 Dell / 官方支持页白底图，核对机身形态、天线与网口 | RS700、RS300、RAXE300、RAXE500、RBK752、RBK853、XR500 |
| Linksys 官方支持页 + 官方商店       | 官方支持页高清斜视图、官方商店 3-pack 白底图                   | Hydra Pro 6E、Velop AC2200                            |
| 小米/Redmi 官方商城 + 授权零售图    | 官方商城产品图与苏宁自营白底商品图，按品牌和型号分别登记       | Mi Router AC2100、Redmi Router AC2100、BE3600 Pro     |
| 荣耀授权零售商品图                  | 荣耀路由 4 Pro（XD30）800×800 白底正面图                       | 路由 XD30                                             |
| Ruijie Reyee 官网 + 苏宁商品图      | 官方 1440×1440 白底渲染图，核对 4/5 天线与接口布局             | RG-EW3000GX Pro、RG-EW1800GX Pro、RG-EW3000GX         |

以上 16 张均通过人工联系表复核：同一图内检查机身形态、天线数量、接口布局与型号标识；未使用 AI 生成图、近似型号图或带场景背景的营销图。图片来源 URL 记录在本地 `.tmp/image-sourcing/sources-final.json`，不随仓库提交。

## 历史批次官方图来源

| 来源                    | 用法                                                            | 覆盖型号                                                                         |
| ----------------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 小米全球站产品 JSON-LD  | 产品名 + 产品页 + 官方 `image`                                  | BE3600、AX9000、AX3600、AX1800、Mi Router 4A                                     |
| 米家百科产品 API        | `data.realIcon` 官方 CDN 图标                                   | BE6500 Pro、BE5000、BE7000、AX6000、AX3000、Redmi AX5400/AX6000/AX3000/AX5       |
| ASUS 官网产品相册       | `asus.com/media/global/gallery/*_setting_xxx_0_90_end_2000.png` | RT-AX3000、RT-AX89X、GT-AX6000（ROG 官网）；TUF-BE3600 用官网 CDN `lin_a_01.png` |
| H3C 官网资源库          | `resource.h3c.com` 产品图                                       | Magic BE18000、Magic R300                                                        |
| Honor 官网产品列表      | `product-list/routers/*/*-id-white.png`                         | 路由 X4 Pro、路由 4                                                              |
| Netgear 官网 `og:image` | `assets.netgear.com/transform/...`                              | Nighthawk RS700S                                                                 |
| 腾达商城商品接口        | `/tdc/api/p/store/product/info?prodId=...` 的 `pic` 官方主图    | AC10、AC21、AC23、AX12、MW6                                                      |
| ASUS ROG 官网产品页     | 产品页产品图直链                                                | ROG Strix GS-BE7200                                                              |
| 小米官网产品直链        | 产品页官方产品图                                                | Router BE7200 Pro、Router BE10000 Pro                                            |
| 华为官网规格页          | 产品页官方产品图                                                | 凌霄子母路由 Q7 电线版                                                           |
| D-Link 澳洲/台湾官网    | 产品页 `images/product_images/*` 与 `-/media/product-pages/*`   | DPN-BE7212GR、C36                                                                |
| TP-Link 中国官网        | 产品页官方产品图                                                | 大道 BE6400（TL-7DR6460）                                                        |
| Keenetic 官网           | 产品页 `storage/uploads/*` 官方产品图                           | Titan SE KN-4210                                                                 |
| Cudy 官方 Shopify CDN   | 产品页 `og:image` 官方 5000×5000 透明底产品图                   | WR5000                                                                           |
| Acer 官方新闻稿 CDN     | Prezly `Product-01/02` 官方产品图                               | Connect Ovia T360、Connect Ovia T520                                             |

已被明确拒绝的错误候选：ASUS TUF-BE3600 的 `pic_Protection.jpg`（功能宣传图）、ZTE 页面抓到的新闻配图、ZTE AX5400 的蓝底星空图、Tenda MW6 的二维码图、D-Link 自动候选误抓的 DWM-222W 上网卡；本轮还拒绝 ASUS `RT-BE68U`（真实产品线无此型号）、ASUS `RT-BE36U`（无可靠候选）、Xiaomi `Mi Router AX5400`（搜索结果为 Redmi AX5400）、Xiaomi `BE7000T`（仅找到 BE7000，版本不符）、Redmi `BE5000`（商品图为 Xiaomi 品牌）、Honor `BE3 Pro`（与华为同名产品冲突）、Linksys `MX8000`/`AX5600`（现有规格与真实产品不符）、Mercusys `Halo BE25`（真实型号为 Halo H25BE，规格不符）。这些型号继续保留品牌图回退，不拿近似型号冒充。

## 取图与验收流程

1. 优先用官网站内搜索/产品列表定位型号产品页；官网已下架或地区站无页时，可从品牌官方商店、官方新闻稿、授权零售平台商品页补充，但必须确认型号与外观一致。
2. 解析产品页主图，优先 `og:image`、页面主 `<img>`、官方 CDN 资产名（如 Netgear `img_1_product_sku_1x`）；小米/红米用米家百科或全球站 JSON-LD，华为用官方支持页/产品列表图。
3. 按“白边比例 + 方形程度 + 分辨率”评分，排除场景图、banner、多件套图、二维码与新闻配图。
4. 人工联系表复核：同一联系表内检查机身形态、天线数量、接口布局是否符合该型号；同型号不同配色/版本可接受，但不能用相近型号替代。
5. 无法确认独立机型图时标记 `unmatched`，不拿相近型号、AI 生成图或营销图冒充。
6. 统一导出 900×900 白底 WebP，上传 Blob，HTTP 200 且 `content-type: image/webp` 视为成功；本次新增 16 个对象已逐一 HEAD 校验。

## 已知限制

- 27 个型号仍无可靠真实图，主要原因是官网已下架、地区站无对应页、型号疑似虚构/重复，或现有数据规格与真实产品不一致。
- 不为凑覆盖率伪造、拼接或拿相近型号替代真实产品图；Xiaomi AX9000 的全球站官方图仅 256×256，已按规范放大到 900×900，清晰度低于其他机型。
- Blob 是公开只读资源；写入 token 只存在本地，不进入仓库与构建产物。
- 若后续补充图片，按同一路径命名覆盖对象即可，无需改代码；新增型号需同步 `router-image-map.ts`。
- 已于 2026-12-09 更新映射与文档；本次新增 16 个 Blob 对象已逐一 HEAD 校验；线上以 `main` 部署后的 Blob 资源为准。
