# 数据口径

RouterSpec 的数据分两层，避免把完整硬件字段打进客户端 Bundle：

```text
data/routers.json
  └─ scripts/build-router-index.mjs
      └─ public/data/routers.index.json
          └─ app/lib/summaries.ts（客户端读取）
```

- **全量数据**：`data/routers.json`，服务端数据源，含完整字段。
- **精简索引**：`public/data/routers.index.json`，由脚本生成，客户端只读 `RouterSummary` 字段。
- **服务端读取**：`app/lib/data.ts` 负责类型校验、品牌聚合与统计。
- **数量口径**：机型/品牌数量动态计算，不在页面硬编码；文档与 README 中的数字须标注截止版本。

## 核心字段

| 字段                    | 说明                                   |
| ----------------------- | -------------------------------------- |
| `id`                    | 全局唯一、稳定的 kebab-case 标识       |
| `brand` / `brand_zh`    | 品牌英文名 / 中文名                    |
| `model` / `name`        | 型号 / 展示名称                        |
| `wifi_standard`         | WiFi 7、WiFi 6 等标准                  |
| `cpu` / `chipset`       | CPU 型号 / 芯片厂商                    |
| `ram` / `flash`         | 内存 / 闪存                            |
| `wireless_speed`        | 无线速率与频段组合                     |
| `ports`                 | 端口数量、速率与类型                   |
| `antennas`              | 天线数量与内置/外置                    |
| `protocols`             | IPv6、WPA3、Mesh 等协议                |
| `dimensions` / `weight` | 尺寸 / 重量                            |
| `release_year`          | 发布年份                               |
| `price_range`           | 公开参考价格区间                       |
| `product_url`           | 厂商产品页                             |
| `image`                 | 品牌占位图；官网图由 Blob 映射单独管理 |

## 新增或修正机型

1. 在厂商官网核对品牌、型号、发布年份与字段，保留来源链接和核对日期。
2. 选择稳定 `id`，不得与既有数据重复；型号改版时新增 id，不要静默覆盖旧记录。
3. 无法核实的字段留空，不猜、不用评测文章替代官方规格。
4. 运行 `npm run build:data`，提交生成后的 `public/data/routers.index.json`。
5. 如新增中文/英文名称，补齐 `app/lib/i18n/` 三语词条。
6. 通过 `check:i18n`、`typecheck`、`test:coverage`、`build` 后提交 PR。

## 官网图约定

- 只使用厂商官网同型号白底图，统一 900×900 WebP。
- 上传 Vercel Blob 后登记映射；未匹配型号回退品牌图。
- 不使用第三方评测图、渲染图或带水印图片冒充官网图。
- 修改图片域名或 CSP 时同步更新 `next.config.ts` 与安全说明。

完整流程见 [`docs/router-images.md`](https://github.com/sutchan/RouterSpec/blob/main/docs/router-images.md)。
