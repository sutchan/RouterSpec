# 品牌 Logo 资源与接入说明

> Version: v0.13.40　|　最后同步：2026-12-09
> 适用范围：`/brands` 品牌库卡片、品牌索引标签。品牌 Logo 是品牌识别资源，不等同于机型白底图。

## 1. 实现方式

- 资源目录：`public/images/brands/<slug>.webp`，与 `BrandProfile.slug` 一一对应。
- 映射文件：`app/lib/brand-logos.ts` 的 `BRAND_LOGO_MAP`；`getBrandLogo(slug)` 仅在命中时返回路径。
- 卡片：`app/brands/brand-card.tsx` 在白色圆角图台内用 `next/image` 渲染 Logo，`object-contain` 保持原始比例；未命中时回退品牌字母缩写。
- 索引：`app/brands/brands-content.tsx` 在品牌索引标签内渲染 18×18 Logo，并加白色底片，保证暗色主题下深色标识仍可辨识。
- 全部资源统一为透明背景 WebP，最长边不超过 480 px，文件普遍小于 30 KB。

## 2. 23 个品牌来源

| 品牌        | Slug          | 来源                                                                                  |
| ----------- | ------------- | ------------------------------------------------------------------------------------- |
| ASUS        | `asus`        | Iconify `thesvg-color:asus`                                                           |
| TP-Link     | `tp-link`     | Iconify `thesvg-color:tp-link`                                                        |
| Xiaomi      | `xiaomi`      | Iconify `thesvg-color:xiaomi`                                                         |
| Huawei      | `huawei`      | Iconify `thesvg-color:huawei`                                                         |
| Netgear     | `netgear`     | Iconify `thesvg-color:netgear`                                                        |
| Linksys     | `linksys`     | Iconify `thesvg-color:linksys`                                                        |
| ZTE         | `zte`         | Iconify `thesvg-color:zte`                                                            |
| Honor       | `honor`       | Iconify `thesvg-color:honor`                                                          |
| Ubiquiti    | `ubiquiti`    | Iconify `thesvg-color:ubiquiti`                                                       |
| MikroTik    | `mikrotik`    | Iconify `thesvg-color:mikrotik`                                                       |
| Synology    | `synology`    | Iconify `thesvg-color:synology`                                                       |
| Acer        | `acer`        | Iconify `thesvg-color:acer`                                                           |
| Keenetic    | `keenetic`    | Iconify `thesvg-color:keenetic`                                                       |
| Tenda       | `tenda`       | 官网 `https://www.tenda.com.cn/images/brand/logo-primary.svg`                         |
| Ruijie      | `ruijie`      | 官网 `https://www-file.ruijie.com.cn/chineseResources/UIA/news/images/logo.svg`       |
| D-Link      | `d-link`      | 官网 `https://www.dlink.com/en/-/media/logos/dlink/logoblue.svg`                      |
| Zyxel       | `zyxel`       | 官网 `https://www.zyxel.com/library/assets/homepage/Zyxel_Networks_logo_color.png`    |
| H3C         | `h3c`         | 官网 `https://resource.h3c.com/en/tres/NewWebUI/2025/images/new/highly-logo.png`      |
| Mercusys    | `mercusys`    | 官网 `https://www.mercusys.com/res/style/images/mercusys-logo.png`                    |
| Cudy        | `cudy`        | 官方商店 `https://cdn.shopify.com/s/files/1/0673/4748/0820/files/cudy-logo-black.png` |
| eero        | `amazon-eero` | 官网 `https://www.eero.com/` 页头内联 SVG                                             |
| Redmi       | `redmi`       | 公开品牌标识检索结果，已与官方 Redmi 字标人工比对                                     |
| Google Nest | `google-nest` | 公开品牌标识检索结果，采用 2025 版「G + Nest」横向组合                                |

Iconify 资源通过 `https://api.iconify.design/thesvg-color/<name>.svg` 获取。官网资源可能随站点改版失效；重新抓取时以 `docs/brand-logos.md` 表格中的页面或 URL 为起点，不要用近似品牌或 AI 生成标识替代。

## 3. 标准化流程

1. SVG 以 500 density 光栅化，PNG/JPG 直接读取，最长边限制在 640 px。
2. 以白色为底裁掉外边距；按像素到纯白的距离生成 alpha，去除白底并保留彩色边缘。
3. 再次按透明度裁边，最长边压到 480 px，四周留 12 px 透明安全区。
4. 输出 WebP（quality 92、alphaQuality 100），写入 `public/images/brands/`。
5. 在 `BRAND_LOGO_MAP` 注册 slug；运行 `tests/lib/brand-logos.test.ts`，确认每个档案都有唯一文件。

新增品牌时，按「先补品牌档案 → 再补 Logo 与映射 → 最后跑测试」的顺序执行。未找到可靠标识时保留字母缩写回退，不临时生成近似 Logo。

## 4. 版权与使用边界

Logo 与品牌名称归各厂商所有，本站仅用于品牌识别与信息检索，不表示厂商背书。页面已有免责声明；如需商用或再分发，请先核对各品牌商标与媒体使用条款。机型白底图的取图与验收见 [`router-images.md`](./router-images.md)。
