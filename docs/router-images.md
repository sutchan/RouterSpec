# Filename: docs/router-images.md

# Version: v0.13.32

# 路由器机型图：Vercel Blob 存储与官网匹配

> 更新时间：2026-12-07
> 图片来源：各品牌官网产品页的官方产品图（白底或透明底），按机型逐一匹配。
> 存储：Vercel Blob 公共存储，路径 `routers/{router.id}.webp`。

## 结论

- 已上传 **66 张**机型图到 Vercel Blob；其中 **65 张**能对应 `data/routers.json` 的 155 个型号。
- 覆盖率为 **65 / 155（41.9%）**；其余 90 个型号不伪造机型图：列表图台显示品牌图，详情/快速预览同样回退品牌图。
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

| 品牌     | 已匹配 / 总数 | 说明                                                      |
| -------- | ------------- | --------------------------------------------------------- |
| TP-Link  | 21 / 27       | 6 个型号美国站无对应页或型号可疑                          |
| ASUS     | 12 / 22       | 部分型号（RT-BE68U、RT-BE36U、TUF-BE3600 等）官网无独立页 |
| Netgear  | 5 / 19        | RS300 无独立产品资产；其余多为页面下架                    |
| Huawei   | 8 / 10        | AX3 Pro、WS7200 无独立机型图                              |
| H3C      | 3 / 5         | 部分页面只有营销 banner                                   |
| Mercusys | 4 / 5         | —                                                         |
| MikroTik | 6 / 6         | 官网 CDN 产品图                                           |
| Ubiquiti | 6 / 6         | 官网 CDN 产品图                                           |
| Linksys  | 0 / 8         | 官网产品页路径未确认/已调整                               |
| Xiaomi   | 0 / 14        | 中国站产品页未稳定定位                                    |
| Redmi    | 0 / 8         | 同上                                                      |
| ZTE      | 0 / 7         | 同上                                                      |
| Honor    | 0 / 5         | 同上                                                      |
| Tenda    | 0 / 7         | 同上                                                      |
| Ruijie   | 0 / 6         | 同上                                                      |
| **合计** | **65 / 155**  | 另有 1 张 `h3c-magic-nx15000` 曾上传但无对应数据 id       |

## 取图与验收流程

1. 用官网站内搜索/产品列表定位型号产品页，不用第三方电商图。
2. 解析产品页主图，优先 `og:image`、页面主 `<img>`、官方 CDN 资产名（如 Netgear `rs500_1`）；华为用 `RESERVE_FIELD32` 指向的官方列表图。
3. 按“白边比例 + 方形程度 + 分辨率”评分，排除场景图、banner、多件套图。
4. 人工联系表复核：同一联系表内检查机身形态、天线数量、接口布局是否符合该型号。
5. 无法确认独立机型图时标记 `unmatched`，不拿相近型号或营销图冒充。
6. 统一导出 900×900 白底 WebP，上传 Blob，HTTP 200 且 `content-type: image/webp` 视为成功。

## 已知限制

- 90 个型号仍无官网图，主要原因是官网已下架、地区站无对应页、型号疑似虚构或重复。
- 不为凑覆盖率伪造、拼接或拿相近型号替代官网图。
- Blob 是公开只读资源；写入 token 只存在本地，不进入仓库与构建产物。
- 若后续补充图片，按同一路径命名覆盖对象即可，无需改代码；新增型号需同步 `router-image-map.ts`。
- 已于 2026-12-02 随 `main` 部署到 `https://router.appti.cn/`（v0.13.29）；线上详情/列表/快速预览已使用 Blob 机型图，CSP 已切换为强制执行。
