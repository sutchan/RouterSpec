# Filename: docs/router-images.md

# Version: v0.13.38

# 路由器机型图：Vercel Blob 存储与官网匹配

> 更新时间：2026-12-09
> 图片来源：各品牌官网产品页的官方产品图（白底或透明底），按机型逐一匹配。
> 存储：Vercel Blob 公共存储，路径 `routers/{router.id}.webp`。

## 结论

- 映射中登记 **104 张**机型图，全部对应 `data/routers.json` 的 166 个型号；另有 1 个 `h3c-magic-nx15000` 历史 Blob 对象无对应数据 id，已移除映射项、不再引用。
- 覆盖率为 **104 / 166（62.7%）**；其余 62 个型号不伪造机型图：列表图台显示品牌图，详情/快速预览同样回退品牌图。
- 上一轮新增或替换 **22 张**官方图（Xiaomi 10、Redmi 5、ASUS 3、H3C 2、Honor 1、Netgear RS700S 1）；第四批补 **7 张**：Tenda AC10/AC21/AC23/AX12/MW6、Honor 路由 4 与 ASUS ROG GT-AX6000；本轮随 2025–2026 机型再补 **11 张** 官方图。
- 图片统一为 **900 × 900 白底 WebP（quality 84）**；透明底官方图在导出时铺白，不做外观重绘。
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

| 文件                                   | 作用                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| `app/lib/router-image-map.ts`          | 图片来源唯一映射：`router.id` → `{ url, site }`             |
| `app/lib/router-images.ts`             | `getRouterImage(id, brand)`；只读受控映射，未命中回退品牌图 |
| `app/components/router-card-media.tsx` | 列表卡片 5:4 白底产品图台，紧凑密度 16:9                    |
| `app/components/router-card.tsx`       | 列表卡片编排，按 `showModelImage` 选择机型图/占位图         |
| `app/components/router-card-specs.tsx` | 规格摘要：CPU / 内存 / 速率 / 闪存                          |
| `app/routers/[id]/router-hero.tsx`     | 详情页 1:1 白底画布，`object-contain`                       |
| `app/components/quick-view-modal.tsx`  | 快速预览 1:1 白底画布，`object-contain`                     |
| `app/lib/storage.ts`                   | `showModelImage` 默认开启                                   |
| `next.config.ts`                       | `images.remotePatterns` 放行 Blob 域名；CSP `img-src` 同步  |

`getRouterImage` 不接收任意外部 URL，只查询代码内登记的映射；未登记型号回退 `/images/routers/{brand}.svg`，品牌未知再回退 `/images/placeholder-router.svg`。

## 覆盖明细

| 品牌     | 已匹配 / 总数 | 说明                                                                          |
| -------- | ------------- | ----------------------------------------------------------------------------- |
| TP-Link  | 22 / 28       | 新增 TL-7DR6460；其余 6 个型号美国站无对应页或型号可疑                        |
| ASUS     | 17 / 23       | 新增 ROG Strix GS-BE7200；其余官网无独立产品页                                |
| Netgear  | 5 / 19        | RS700S 已替换为官方塔式主图；RS300 图与 RS700S 重复，不登记                   |
| Huawei   | 9 / 11        | 新增 Q7 电线版；AX3 Pro、WS7200 仍无同型号独立白底图                          |
| H3C      | 5 / 5         | 新增 Magic BE18000、Magic R300                                                |
| Mercusys | 4 / 5         | Halo BE25 官方详情页 404                                                      |
| MikroTik | 6 / 6         | 官网 CDN 产品图                                                               |
| Ubiquiti | 6 / 6         | 官网 CDN 产品图                                                               |
| Linksys  | 0 / 8         | 官网产品页路径未确认/返回 429                                                 |
| Xiaomi   | 12 / 16       | 新增 BE7200 Pro、BE10000 Pro；米家百科 realIcon + 官方产品图                  |
| Redmi    | 5 / 8         | 米家百科 realIcon，按标准版型号匹配                                           |
| ZTE      | 0 / 7         | 官方图多为蓝底星空，非白底；新闻配图已剔除                                    |
| Honor    | 2 / 5         | X4 Pro、路由 4 用官网产品列表白底图；BE3 Pro 未定位到独立图                   |
| Tenda    | 5 / 7         | 商品接口官方主图：AC10、AC21、AC23、AX12、MW6；AX1800/AX3000 仍无法确认同型号 |
| Ruijie   | 0 / 6         | 官网无稳定独立产品图                                                          |
| D-Link   | 2 / 2         | 新增 DPN-BE7212GR、C36 官网产品图                                             |
| Acer     | 2 / 2         | 新增 Ovia T360、T520 官方新闻素材                                             |
| Keenetic | 1 / 1         | 新增 Titan SE 官网产品图                                                      |
| Cudy     | 1 / 1         | 官网产品页 429，改用官方 Shopify CDN 的 5000×5000 透明底产品图                |
| **合计** | **104 / 166** | 104 个映射键全部命中数据；无孤儿映射                                          |

## 官方图来源（本轮）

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

已被明确拒绝的错误候选：ASUS TUF-BE3600 的 `pic_Protection.jpg`（功能宣传图）、ZTE 页面抓到的新闻配图、ZTE AX5400 的蓝底星空图、华为 AX3 白色系列图（无法确认 AX3 Pro/WS7200）、Tenda MW6 的二维码图、D-Link 自动候选误抓的 DWM-222W 上网卡；本轮改为精确官方文件名后确认可用。Cudy WR5000 最初官网 429，后从其官方 Shopify CDN 取得 5000×5000 透明底产品图，转白底后入库。

## 取图与验收流程

1. 用官网站内搜索/产品列表定位型号产品页，不用第三方电商图。
2. 解析产品页主图，优先 `og:image`、页面主 `<img>`、官方 CDN 资产名（如 Netgear `img_1_product_sku_1x`）；小米/红米用米家百科或全球站 JSON-LD，华为用官方支持页/产品列表图。
3. 按“白边比例 + 方形程度 + 分辨率”评分，排除场景图、banner、多件套图、二维码与新闻配图。
4. 人工联系表复核：同一联系表内检查机身形态、天线数量、接口布局是否符合该型号；同型号不同配色/版本可接受，但不能用相近型号替代。
5. 无法确认独立机型图时标记 `unmatched`，不拿相近型号或营销图冒充。
6. 统一导出 900×900 白底 WebP，上传 Blob，HTTP 200 且 `content-type: image/webp` 视为成功；本次已对 104 个映射对象逐一 HEAD 校验。

## 已知限制

- 62 个型号仍无官网图，主要原因是官网已下架、地区站无对应页、型号疑似虚构/重复，或产品页为 SPA 无法稳定提取。
- 华为 AX3 Pro / WS7200 只有白色 AX3 系列外观图，无法确认对应黑色版本；ZTE 官方图多为蓝底星空；Tenda AX1800/AX3000 只有 AX3/AX3000 Pro 等不同型号名的主图，不能当作同型号。
- 不为凑覆盖率伪造、拼接或拿相近型号替代官网图；Xiaomi AX9000 的全球站官方图仅 256×256，已按规范放大到 900×900，清晰度低于其他机型。
- Blob 是公开只读资源；写入 token 只存在本地，不进入仓库与构建产物。
- 若后续补充图片，按同一路径命名覆盖对象即可，无需改代码；新增型号需同步 `router-image-map.ts`。
- 已于 2026-12-09 更新映射与文档；104 个映射对象已逐一 HEAD 校验；线上以 `main` 部署后的 Blob 资源为准。
