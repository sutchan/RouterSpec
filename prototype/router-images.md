# 路由器产品图片资源（历史清单，已废弃）

> 状态：已废弃（v0.13.32）。现行方案见 [机型图方案文档](../docs/router-images.md)。
> 原手工下载路径 `public/routers/*.jpg` 已不再使用；该目录为空，运行时不读取。

## 现行方案

- 官网机型图经审核后统一导出为 **900 × 900 白底 WebP**，存入 Vercel Blob 的 `routers/{router.id}.webp`。
- 受控映射表 `app/lib/router-image-map.ts` 是唯一来源；未登记型号回退品牌 SVG，品牌未知再回退 `/images/placeholder-router.svg`。
- 列表卡片、详情页、快速预览统一通过 `getRouterImage(id, brand)` 取图；关闭「商品型号主图」时显示中性占位图。
- 新增或替换图片只需按同一对象路径覆盖 Blob 对象；新增型号须同步映射表，不再需要本地手工取图清单。

## 历史清单去向

原文档中的官网图片链接、`public/routers/*.jpg` 目标文件名以及 800 × 800 JPG/PNG 建议均已失效，已从文档中删除，避免与当前 Blob 方案混淆。
