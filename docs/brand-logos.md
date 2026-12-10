# 品牌 Logo 资源与接入说明

> Version: v0.13.50　|　最后同步：2026-12-10
> 适用范围：`/brands` 品牌库卡片、品牌索引标签。品牌 Logo 是品牌识别资源，不等同于机型白底图。

## 1. 实现方式

- 资源目录：`public/images/brands/<slug>.webp`，与 `BrandProfile.slug` 一一对应。
- 映射文件：`app/lib/brand-logos.ts` 的 `BRAND_LOGO_MAP`；`getBrandLogo(slug)` 仅在命中时返回路径。
- 卡片：`app/brands/brand-card.tsx` 在白色圆角图台内用 `next/image` 渲染 Logo，图台 96×64，`object-contain` 保持原始比例；未命中时回退品牌字母缩写。
- 索引：`app/brands/brands-content.tsx` 在品牌索引标签内渲染 24×24 Logo，并加白色底片，保证暗色主题下深色标识仍可辨识。
- 全部资源统一为透明背景 WebP，最长边不超过 480 px；多数小于 30 KB，最大约 42 KB。
- 54 个品牌档案均已接入 Logo；未命中映射时仍保留字母缩写回退，作为新增品牌的首版兜底。

## 2. 54 个品牌来源

### 2.1 首批 23 个品牌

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

### 2.2 新增 31 个品牌

| 品牌          | Slug        | 来源                                                                                                                                 |
| ------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| FAST 迅捷     | `fast`      | 公开品牌标识检索结果（蓝色 FAST＋迅捷横版），与官网字标交叉核对                                                                      |
| 磊科 netcore  | `netcore`   | 公开品牌标识检索结果（黑色 net-core 磊科字标），与官网字标交叉核对                                                                   |
| 360 安全路由  | `360`       | 公开品牌标识检索结果（绿色 360 标识），保留官方标语；与 360 官网视觉核对                                                             |
| 京东云无线宝  | `jd-cloud`  | 公开品牌标识检索结果（彩色 Wi-Fi 图形＋中文名称），与京东云无线宝官方图标核对                                                        |
| GL.iNet       | `glinet`    | 官方商店 `https://cdn.shopify.com/s/files/1/0711/7733/9063/files/GL-iNet_logo_1_db079dc3-0b1a-40bf-9328-9813e4d51736.png`            |
| 迈普 Maipu    | `maipu`     | 公开品牌标识检索（MAiPU 字标＋MAKE IT INTELLIGENT），与官网「CEC 中国电子｜MAIPU」组合交叉核对                                       |
| 神州数码 DCN  | `dcn`       | 官网 `https://dcnetworks.com.cn/Public/home/images/logo.png`                                                                         |
| 飞鱼星        | `feiyuxing` | 官网 CDN `https://omo-oss-image.thefastimg.com/portal-saas/pg2026062411072020345/cms/image/e6981f0f-5a26-455e-8cd6-176e862a70f1.png` |
| 艾泰          | `aite`      | 官网 `https://32584158.s21i.faiusr.com/4/ABUIABAEGAAgj-r2tAYoqqXn0AYwkgE4HQ.png`                                                     |
| 维盟 WayOS    | `wayos`     | 官网 `https://www.wayos.com/uploads/allimg/20260626/1-260626153609413.png`                                                           |
| 深信服        | `sangfor`   | 官网 `https://download.sangfor.com.cn/sangforlogo.png`                                                                               |
| 烽火          | `fiberhome` | 官网 `https://www.fiberhome.com/r/cms/www/fenghuotongxin/images/public/logo.png`                                                     |
| 天邑 TY       | `ty`        | 官网 `https://www.tianyisc.com/Uploadfiles/Picture/2020-11-10/202011101627539603.png`                                                |
| 九联          | `jiulian`   | 官网 `https://www.unionman.com.cn/assets/images/logo.png`（抓取需 Referer）                                                          |
| 创维          | `skyworth`  | 官网白色字标，按透明度重新着色为深色，保证白底卡片可见                                                                               |
| 友华          | `youhua`    | 官网 `http://www.youhuatech.com/uploads/img/header/logo.png`                                                                         |
| EDIMAX 讯舟   | `edimax`    | 官网 `https://www.edimax.com/edimax/mw/cufiles/images/web/logo.png`                                                                  |
| DrayTek 居易  | `draytek`   | 官网 `https://www.draytek.com/assets/images/logo.svg`                                                                                |
| EnGenius 神准 | `engenius`  | 官网 `https://www.engeniustech.com/apac/wp-content/uploads/2023/07/Group-1096.svg`                                                   |
| TOTOLINK      | `totolink`  | 官网 `https://www.totolink.net/logo.svg`                                                                                             |
| ipTIME        | `iptime`    | 公开品牌标识检索结果（黑红 ipTIME 字标），已去除浅灰底并裁边                                                                         |
| Buffalo       | `buffalo`   | 官网 `https://www.buffalo.jp` 页头内联 SVG                                                                                           |
| Elecom        | `elecom`    | Wikimedia Commons `Elecom_logo.svg`                                                                                                  |
| AVM FRITZ!Box | `avm`       | Wikimedia Commons `AVM_logo_(1986-2025).svg`                                                                                         |
| Firewalla     | `firewalla` | 官方商店 `https://cdn.shopify.com/s/files/1/1766/2665/files/IconWithText_d42ff69c-682c-4a34-aff6-af4fe2e176ca_600x178.png`           |
| Plume         | `plume`     | 官网 `https://cdn.plume.com/3d/e7/9a1231cd49b0be4ddff27a690c73/logo-horizontal-white.svg`，白色变体已重着色                          |
| Cisco         | `cisco`     | Wikimedia Commons `Cisco_logo_blue_2016.svg`                                                                                         |
| Aruba (HPE)   | `aruba`     | Wikimedia Commons `Aruba_Networks_logo.svg`                                                                                          |
| Juniper       | `juniper`   | Wikimedia Commons `Juniper_Networks_logo.svg`                                                                                        |
| Fortinet      | `fortinet`  | 官网 `https://www.fortinet.com/content/dam/fortinet/images/general/fortinet-logo.svg`                                                |
| Ruckus        | `ruckus`    | Wikimedia Commons `CS-Ruckus-logo.png`（CommScope RUCKUS 现行组合标）                                                                |

白色或浅色字标（创维、Plume）以及白字版迈普候选，先按 alpha 提取轮廓，再统一着色为 `#1d1d1b`；不改变字形比例，也不以 AI 生成近似标识。图片检索来源仅用于品牌识别，版权归各厂商所有。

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
