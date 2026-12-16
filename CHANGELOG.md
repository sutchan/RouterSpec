# 变更记录 (Changelog)

本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/) 规范。

## [Unreleased]

### 全维度审查与门禁加固 (fix / ci / test / docs)

- 删除失效的重复配置 `vitest.config.mts`：实际生效的一直是 `vitest.config.ts`，双份配置存在静默漂移风险。
- 覆盖率统计口径修正：`app/lib/engagement/state.ts` 只是再导出桶（恒 0%），改统计真正含逻辑的 `likes-state.ts`、`reviews-state.ts`、`summary.ts`；语句覆盖率 91.50%→92.63%，阈值仍为 85%。
- 互动 API 改为先校验机型存在再限流，避免伪造 `routerId` 持续生成限流桶；未知机型直接 404。
- `next.config.ts` 抽 `BLOB_IMAGE_HOST` 单一来源（支持 `NEXT_PUBLIC_BLOB_HOST` 覆盖），CSP `img-src` 与 `images.remotePatterns` 不再各自硬编码。
- CI 补 `permissions: contents: read`、`concurrency`（PR 自动取消旧运行）、`timeout-minutes`；`actions/checkout`、`actions/setup-node` 升级到 v5。
- 新增 `docs/code-review-2026-12-16.md` 审查快照，登记 5 项已修复、8 项待决策建议与确认无问题项。

### 仓库元数据与协作配置集中化 (chore / docs)

- 将 `CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md` 移入 `.github/`，与 Issue/PR 模板、Release 配置集中管理；同步更新 README 双语、Wiki、Issue 模板入口与文档链接检查脚本中的相对路径。
- 新增 `.github/CODEOWNERS`（默认 `@sutchan` 审查）、`.github/SUPPORT.md`（帮助入口与响应预期）、`.github/dependabot.yml`（npm 每周分组 minor/patch、Actions 每月检查）。
- `scripts/check-doc-links.mjs` 将 `.github/CONTRIBUTING.md`、`CODE_OF_CONDUCT.md`、`SECURITY.md`、`SUPPORT.md` 纳入校验范围。
- `FUNDING.yml` 暂未添加：当前没有确认的 GitHub Sponsors 或资助链接，避免填入无效地址。

## [v0.13.56] - 2026-12-13

### 构建基线、安全加固与代码结构治理 (fix / perf / refactor / test / docs)

- 修复 Vercel 构建的 Node 版本告警：`package.json` 的 `engines.node` 由精确补丁版 `22.23.5` 收敛为 `24.x`，与 Vercel 项目设置的 `24.x` 对齐；`.nvmdrc`、CI `node-version`、Docker 基础镜像与文档同步升级到 Node 24 LTS。
- 加固互动 API：请求体改为流式限长 4096 字节，分块请求无 `Content-Length` 也会在超限时返回 413；客户端访客 ID 改走 `X-Viewer-Id` 请求头；限流桶增加硬上限与过期淘汰，避免内存无界增长。
- 拆分 9 个超过 200 行的源文件：品牌详情页 6 个模块、JSON-LD 目录 4 个文件、互动状态 5 个文件、路由列表 hook、SEO 审计脚本与测试夹具；拆分后全部源码文件低于 200 行。
- 品牌详情页与列表简介改为全量 i18n，新增 `brandDetail` 命名空间与 `list.intro` 词条，三语各 465 条且键集合一致；修复中文环境下品牌页仍硬编码中文的问题。
- 补齐语义化 ID：首页 Hero、Header、404、路由详情面包屑、对比表、品牌页统计、使用说明与品牌详情关键容器统一为 kebab-case；原型同步改名并去除旧 ID 残留。
- 新增互动 API 工具测试 6 例（限长、分块、IP 取值等），互动状态测试拆分为点赞/评价两套；全量 31 个测试文件 / 123 用例通过。
- 本地验证：`format:check`、`lint`、`lint:css`、`check:i18n`、`lint:docs`、`typecheck`、`build:data`（230 条）、`test:coverage`、`build`（298 页）全部通过；首页、列表筛选、详情、对比空态、品牌页、使用说明与 404 已完成浏览器回归。

## [v0.13.55] - 2026-12-12

### 中文产品命名与定位 (feat / i18n / SEO)

- 新增 `app/lib/router-name.ts`，在中文环境使用「中文品牌 + 原型号 + 中文产品定位」组合；型号作为官方专有名词保留，不做强行意译。
- 根据频段与品类生成「三频 WiFi 7 Mesh 路由器」「双频 WiFi 6 游戏路由器」「企业路由器」「安全网关」「无线 AP」等定位；只把 Deco/Orbi/Velop/ZenWiFi/Halo/Nova 等专门 Mesh 系列判定为 Mesh，避免 EasyMesh/OneMesh 兼容机型被误标。
- 列表卡片、详情页 H1、快速预览、对比表、热门机型、底部对比栏、面包屑、规格表与图片 alt 全部接入中文定位；英文环境保留英文品牌与型号。
- 详情页标题、描述、关键词、Open Graph、Product/WebPage/Breadcrumb JSON-LD 与首页、品牌页结构化数据同步使用中文品牌名，并补充产品定位关键词。
- 搜索支持「三频」「安全网关」等中文定位词，解决只能搜品牌/型号的问题。
- 三语词条未新增 key；中文定位词内置简中/繁中/英文三套术语。测试新增 `router-name` 12 条、中文定位搜索 1 条，并更新卡片图台用例。
- 本地验证：typecheck、lint、test（29 套件 / 117 用例）、check:i18n、format:check、lint:docs、build（298 页）全通过。

## [v0.13.54] - 2026-12-12

### 全站文案与机型参数复核 (fix / data / docs)

- 逐条对照厂商官网/官方规格书复核 230 款机型，修正 30 余条确认错误：Acer Ovia T520、Cudy WR5000、Keenetic Titan SE、Xiaomi BE3600 2.5G、Mercusys Halo H25BE、ZTE 问天 BE7200 Pro+、TP-Link TL-7DR6460、Archer GE800、Archer BE230、Archer BE550、Archer BE900、Archer BE3600、Deco BE65/BE75/BE85、Tenda AX12、Xiaomi 4A、Mercusys AC12、Zyxel AX7501-B0、Ubiquiti U7 Pro Max 等。
- 重点修复「描述写的是另一台机器」与端口/内存/天线/尺寸互相矛盾：BE3600 2.5G 不再写成 BE7000T、H25BE 不再写成 BE25/BE5000、问天 Pro+ 不再写成 Pro/512MB；U7 Pro Max 明确为无线 AP，不再把 2.5G 口写成 10G。
- 续查 TP-Link WiFi 7 系列：Archer BE550 由 BE6500/4×1G 改为 BE9300/5×2.5G；Archer BE900 由 BE22000 三频改为 BE24000 四频；Archer BE3600 与 Deco BE65/BE75/BE85 的频段速率、端口、天线数量同步官方规格。
- 删除重复的 `netgear-nighthawk-rs700s` 旧记录，保留正确的 `netgear-rs700s`，新增 `netgear-rs600`（BE18000、双 10G、8 天线），总数仍为 230 款；图片映射同步迁移，避免 RS600 误用 RS700S 图片。
- 统一 MikroTik 品牌显示，移除无官方依据的中文名「微客」，并同步 6 条描述。
- 补全 4 条被漏写的 USB/端口规格（RB5009、hAP ac3、N60 Pro、Archer C7），修复空端口速率与 2 条 `1x 2.5G...` 占位文本。
- 三语修正设置说明与免责声明：机型图开关改为「实拍图优先，未收录回退品牌 Logo（约 30%）」，与实现一致；使用说明澄清页内筛选不写回 URL，`q` / `brand` / `wifi` 仅作为初始条件。
- 新增 2 条数据测试：品牌+型号组合不得重复、端口文本/规格不得含占位符或空速率；全量 28 套件 / 104 用例通过。
- 本地验证：build:data（230 条）、typecheck、lint、test、check:i18n（三语各 431 条）、format:check、lint:docs、build 全通过。

## [v0.13.53] - 2026-12-12

### 首页查询入口重构与 SEO/GEO 补强 (feat / seo / ux)

- 首页 Hero 新增搜索框与 `WiFi 7 / WiFi 6 / 2.5G / 10G / Mesh` 快捷筛选，表单直接进入 `/routers?q=`，首屏即可开始检索。
- 「热门机型」改为可解释的「2026 新收录」，精选 Xiaomi BE7200 Pro、Huawei 凌霄子母路由 Q7 电线版、TP-Link TL-7DR6460、ASUS ROG Strix GS-BE7200，覆盖 4 个品牌且均有官网实拍图；移动端只展示前 2 款，避免首屏过长。
- 统计条改为 230 款路由器、54 个品牌、63 款 WiFi 7、136 张官网图，并显示数据更新时间；移除缺乏信息量的「30 项参数」「24/7」。
- 新增「按场景选」（WiFi 7 旗舰、2.5G 入门、Mesh 组网、WiFi 6 性价比）、两款机型对比预览与数据说明 FAQ；FAQ 同时输出 FAQPage，结构化数据新增 ItemList。
- H1 不再使用 `opacity` 入场动画，并显式包含 RouterSpec 实体名；首页与品牌区留白压缩，品牌区由 54 张全量卡片改为 Top 15，移动端 8 张，修复同名品牌重复展示。
- `/routers` 支持 `?wifi=` 与 `?q=` 初始化筛选；搜索范围扩展至 WiFi 标准、无线速率、端口与 Mesh 等功能标签，单字搜索仍只匹配名称/型号/品牌，避免误命中。
- 补充三语词条 431 条 × 3；同步 README、README_EN、CITATION、llms.txt、概览、模块、用户指南、任务双文档与 `docs/releases/v0.13.53.md`。
- 本地验证：typecheck、lint、28 套件 / 102 用例、298 个静态页面构建、format:check、lint:docs、check:i18n 全通过；首页、`?q=2.5G`、`?q=Mesh`、`?wifi=WiFi+7` 与预选对比链接实测正常。

## [v0.13.52] - 2026-12-12

### 机型数据审计与 2025–2026 机型补录 (feat / data / test)

- 新增 8 款代表机型：Xiaomi Router BE19000 Pro、Huawei Router X2 Pro、TP-Link Archer BE670、TP-Link TL-7DR7290、ASUS ProArt PRT-BE5000、TP-Link Archer BE9700、ASUS RT-BE9700、Netgear Nighthawk RS700S；数据 222→230 款。
- 8 个新增产品页实测 HTTP 200；新增机型无核实白底图时继续回退品牌 Logo，不伪造产品图。
- 修正 3 条无线速率数值：Archer BE230 23000→3600、Xiaomi BE3600 2.5G 7000→3600、Halo H25BE 5000→3600。
- 修正 ZTE 问天 BE7200 Pro+ 的 `ram_mb` 512→1024，与 1GB 文本一致。
- 修正 3 款无 WiFi 的有线路由/网关：Ubiquiti UDM Pro、MikroTik RB5009、Ruijie RG-EG210G 不再被标为 WiFi 5。
- 补齐 ASUS RT-AXE7800 缺失的 `wireless_speed_mbps`（7800）。
- 核心字段不再使用 `N/A` 占位符，统一区分「官方未公布」「无」与真实值。
- 新增 6 条数据完整性测试，覆盖 ID 唯一性、年份一致、WiFi 标准枚举、速率/内存数值一致性、链接与图片格式。
- 新增《RouterSpec 机型数据审计（2026-12）》，记录审计方法、修正项、新机、指标变化与剩余缺口。
- 同步 README、llms.txt、首页与使用页元信息、概览、模块、用户指南、图片文档、Wiki 与 GitHub SEO 文档为 230 款 / 63 款 WiFi 7。
- 本地验证：typecheck、lint、28 套件 / 101 用例、298 个静态页面构建、format:check、lint:docs、check:i18n 全通过；`npm audit` 0 漏洞。

## [v0.13.51] - 2026-12-11

### 35 个零机型品牌补代表机型 (feat / data / brands)

- 为 31 个新增品牌与 Zyxel、Google Nest、Amazon eero、Synology 四个旧档案各补 1 款可核实的代表路由器、网关或 AP，共 35 款；机型库 187→222 款。
- 54 个品牌全部至少拥有 1 款在库机型，零机型品牌页不再只显示「暂无」。
- 覆盖 WiFi 7、WiFi 6E、WiFi 6、WiFi 5 与无 WiFi 的企业网关/AP；企业设备沿用 `wifi_standard`、`wireless_speed`、`antennas` 为「无」的既有口径。
- 新增机型均附官网或产品页链接；Maipu、WayOS 的 HEAD 请求异常但 GET 正常，Fortinet 与 Juniper 已替换为可访问产品页。
- 新增 35 款机型无核实白底图，继续通过 `getRouterImage()` 回退品牌 Logo，不伪造产品图、不用近似型号冒充。
- 修正 `tp-link-archer-be230` 的发布年份为 2024，并把描述改为与 BE3600、2.5G 端口一致；CPU/RAM/Flash 仍为 `N/A`。
- `brandToSlug()` 增加 `gl-inet → glinet`、`unionman → jiulian` 特例，修复品牌 Logo 回退找不到档案。
- 新增品牌覆盖测试：每个品牌档案都必须有至少一款在库机型；测试总数 95。
- 数据索引重建为 222 条；README、llms.txt、概览、用户指南、图片文档与 Wiki 同步为 222 款 / 54 品牌 / 图片 136 张。

## [v0.13.50] - 2026-12-10

### 补齐 31 个新品牌 Logo (feat / assets / brands)

- 为 v0.13.49 新增的 31 个品牌补齐真实品牌 Logo，品牌库 54 个档案全部有独立透明 WebP 标识，不再依赖字母缩写回退。
- 来源优先品牌官网、官方商店与 Wikimedia Commons；找不到独立文件时使用公开品牌标识检索候选，并与官网字标人工比对，拒绝近似品牌与 AI 生成标识。
- 统一去白底、按 alpha 裁边、最长边 480 px、四周 12 px 透明安全区；创维、Plume 等白色字标重着色为 `#1d1d1b`，保证白底卡片可读。
- 品牌卡 Logo 图台由 56×44 放大到 96×64，品牌索引图标由 18×18 放大到 24×24，宽字标与中文组合标更易辨识。
- `BRAND_LOGO_MAP` 扩至 54 项；资源测试改为要求每个品牌档案都有同名唯一文件，防止新增品牌漏配。
- 新增 `docs/brand-logos.md` 新增 31 个品牌来源表；README、llms.txt、概览文档同步为「54 个品牌均有 Logo」。
- 通过 npm override 将 `zod` 统一到 `^4.6.7`，修复 `@vercel/cli-config` 间接引入的高危内存耗尽告警，`npm audit` 归零。

## [v0.13.49] - 2026-12-10

### 扩充 31 个路由器品牌 (feat / data / seo)

- 按用户清单新增 31 个品牌档案：国产消费级 5 个（迅捷 FAST、磊科 netcore、360 安全路由、京东云无线宝、GL.iNet）、国产企业/商用 6 个（迈普、神州数码 DCN、飞鱼星、艾泰、维盟、深信服）、运营商光猫/家庭网关 5 个（烽火、天邑、九联、创维、友华）、台湾地区及日韩 7 个（EDIMAX、DrayTek、EnGenius、TOTOLINK、ipTIME、Buffalo、Elecom）、欧美及企业级 8 个（AVM、Firewalla、Plume、Cisco、Aruba、Juniper、Fortinet、Ruckus）。
- 品牌档案总数由 23 增至 54；每个品牌补齐三语简介、总部、官网与可核实的成立年份，无法确认的年份留空并显示「待考」，不编造。
- `BrandOrigin` 新增德国、日本、韩国；品牌卡统一链接站内 `/brands/{slug}`，无在库机型时显示「查看品牌档案」。
- 零机型品牌详情页改用「品牌档案」标题，最新发布显示「暂无」，避免把成立年份误标为最新机型年份；结构化数据在年份为空时省略 `foundingDate`。
- 品牌详情页不再对零机型品牌 `noindex`，全部 54 个品牌页纳入 sitemap，强化品牌长尾检索与 AI 引用覆盖。
- 更新品牌档案与 Logo 资源测试；版本 bump 至 v0.13.49。

## [v0.13.48] - 2026-12-10

### 点赞与评价迁移到服务端 (feat / api / storage)

- 新增 `/api/routers/[id]/engagement`、`/like`、`/reviews` 三个同源接口，点赞与评价从浏览器 LocalStorage 迁至 Vercel Blob，跨浏览器共享。
- 点赞按匿名浏览器标识哈希去重，服务端只保存 `sha256` 前 32 位；同一浏览器对同一机型只保留一条评价，可删除后重发，单机型最多 50 条。
- 写入使用 ETag 乐观并发（冲突最多重试 4 次）；读取禁用缓存；请求体上限 4 KB，并校验昵称、评论、评分与 `Content-Type`。
- 增加进程内滑动窗口限流：读取 120/分、点赞 30/分、评价写 6/10 分、删除 10/10 分；错误统一返回 `{ error: { code, message } }`。
- 详情页评价区重写：点赞按钮、平均分与条数、评价表单、本人评价提示与删除、加载/失败状态；三语词条与隐私政策同步为服务端口径。
- 新增 4 套 engagement 单元测试（状态、校验、限流、匿名哈希），版本 bump 至 v0.13.48。

## [v0.13.47] - 2026-12-10

### 列表翻页条 UI 重构 (feat / ui / a11y)

- 移除原来的「首/尾双箭头 + 页码文字 + 圆点」混排，改为桌面端「上一页 + 页码组 + 下一页」结构，当前页使用品牌色实心按钮，首尾页始终可见。
- 新增 `getPaginationItems`：≤7 页完整展示；页数更多时保留首尾与当前页邻域，仅在确实跨过多个页时插入 `…`，避免页码撑爆容器。
- 移动端隐藏页码组，只保留图标式前后翻页与「第 X 页，共 Y 页」摘要，减少窄屏拥挤。
- 补齐 `aria-current="page"`、按钮 `aria-label`、焦点环与禁用态；所有翻页按钮点击区域不小于 44×44px；翻页后自动回到列表顶部，并尊重 `reduceMotion` 设置。
- 新增 `tests/lib/pagination-items.test.ts` 5 个用例；版本 bump 至 v0.13.47。

## [v0.13.46] - 2026-12-10

### 品牌 Logo 回退尺寸修正 (fix / ui)

- 新增 `isBrandLogoFallback(routerId, brand)`：仅在缺少真实机型图且品牌 Logo 存在时返回 true，普通产品图、中性占位图与无 Logo 品牌不参与缩放。
- 列表卡片图台、详情页主图、对比页列头与快速预览统一识别 Logo 回退；Logo 按约 30% 尺寸居中展示，不再撑满图台被误认为产品实拍图。
- 新增 `.router-card-media__logo-frame`：列表卡片与对比列头用 30% × 30% 的居中框架承载 Logo，详情页与快速预览用 35% 内边距获得约 30% 可视尺寸；紧凑密度只取消普通产品图的额外留白，不影响 Logo 缩放。
- 补充 `RouterCardMedia` 回退类名测试与 `isBrandLogoFallback` 判定测试；版本 bump 至 v0.13.46。

## [v0.13.45] - 2026-12-10

### 信息页与页脚导航完善 (feat / docs / i18n)

- 新增 `/about`、`/sources`、`/privacy`、`/terms` 四个信息页，覆盖项目定位、数据来源与核对方法、隐私政策和 MIT 使用条款。
- 页脚重构为「浏览 / 资源 / 关于」三组导航，补充动态机型与品牌统计、GitHub 仓库/Release 入口和全部信息页链接。
- 信息页复用 `InfoPage` 布局，输出独立 metadata、canonical、Open Graph、`WebPage`/`AboutPage` + `BreadcrumbList` JSON-LD，并纳入 sitemap 与 `llms.txt`。
- 三语词条拆出 `lib/i18n/{zh,zh-Hant,en}/pages.ts`，i18n 门禁改为扫描语言目录全部 `.ts` 文件；版本 bump 至 v0.13.45。

## [v0.13.44] - 2026-12-10

### 修复 MikroTik RB5009 商品主图 (fix / images)

- 原 `mikrotik-rb5009.webp` 实际为电源适配器照片，与机型不符；替换为 MikroTik 官网 RB5009UG+S+IN 整机产品图。
- 统一处理为 900×900 白底 WebP，上传至 Vercel Blob 新对象 `routers/mikrotik-rb5009-v2.webp`，避免旧对象 CDN 缓存继续返回错误图。
- `app/lib/router-image-map.ts` 改为指向 v2 对象；版本 bump 至 v0.13.44。

## [v0.13.43] - 2026-12-10

### 全量参数审计与 2020–2026 机型补录 (fix / data / docs)

- 审计 166 款现有数据：修正 14 条参数、删除 8 条重复/虚构/不可确认记录、新增 29 款 2020–2026 主流零售机型，总数达到 **187 款 / 19 个品牌**（55 款 WiFi 7、92 款 WiFi 6、7 款 WiFi 6E、32 款 WiFi 5、1 款无 WiFi）。
- 重点修正 ASUS RT-BE96U / RT-BE88U / RT-BE58U / RT-BE86U / RT-BE82U / RT-BE92U 的速率、端口、内存与尺寸；Linksys Velop AX4200 由错误的 WiFi 6E/BE19000 改回 WiFi 6/AX4200；H3C NX30 Pro、ZTE AX3000/AX5400 系列、Huawei BE7 Pro / BE3 Pro、TP-Link Archer AX72 Pro、Redmi AX6000 同步官网口径。
- 删除重复或虚构型号：ASUS AX86U Pro 重复项、RT-BE68U、RT-BE36U，Huawei BE7 Pro 重复项，H3C NX54 Pro，TP-Link Archer AX9000，Netgear RB-EORS700S / 600S；新增 Netgear Orbi RBE971S / RBE873S 真实型号。
- 新增 29 款：ASUS 5、TP-Link 6、Xiaomi 2、Redmi 1、Huawei 1、Honor 2、ZTE 1、H3C 2、Ruijie 1、Tenda 2、Linksys 1、Netgear 5。
- 清理 3 个孤儿图片映射（`asus-ax86u-pro`、`h3c-magic-nx54-pro`、`huawei-be7-pro`），映射实算 **136/187（72.7%）**；新增机型暂未配图，统一回退品牌 Logo，不用近似型号冒充。
- 同步 README / README_EN、CITATION、llms.txt、01/03/04/05 文档、机型图文档、任务双文档与 v0.13.43 发布说明；版本 bump 至 v0.13.43。

## [v0.13.42] - 2026-12-09

### 继续补齐真实机型白底图 (data / docs)

- 新增 **16 张**真实产品白底图：Netgear 7、Linksys 2、Xiaomi 2、Redmi 1、Honor 1、Ruijie 3。
- 机型图映射从 123 张增至 **139 张**，覆盖 **139/166（83.7%）**；新增 Blob 对象逐一 HEAD 200、`content-type: image/webp`。
- 补齐 Netgear RS700 / RS300 / RAXE300 / RAXE500 / RBK752 / RBK853 / XR500，Linksys Hydra Pro 6E / Velop AC2200，Xiaomi Mi Router AC2100 / BE3600 Pro，Redmi Router AC2100，Honor 路由 XD30，以及 3 款锐捷 Wi-Fi 6 路由器。
- 拒绝品牌或型号不符的候选：Redmi BE5000 实为 Xiaomi BE5000，Honor BE3 Pro 实为华为产品，Linksys MX8000/AX5600 与现有规格不符；未使用 AI 图或近似型号。
- 同步 `docs/router-images.md`、任务双文档与 v0.13.42 发布说明；版本 bump 至 v0.13.42。

## [v0.13.41] - 2026-12-09

### 对比页产品图与入口修复 (fix / ui / test)

- 修复 `/compare` 对比页产品封面始终显示空白 WiFi 图标的问题：列头接入真实机型图 `getRouterImage()`，未匹配机型回退品牌图，关闭机型图偏好时显示中性占位图。
- 将产品图台限制为 220px 宽并保持 4:3，避免只选 2 款时列宽被拉满、封面撑成巨大空白框。
- 「开始对比」入口改为携带 `?ids=` 已选机型；即使 LocalStorage 写入失败，对比页也不会落空。分享链接与入口统一使用 `buildCompareHref()`。
- 新增 `compare-product-image-<id>`、`compare-product-name-<id>` 语义 ID 与 `tests/lib/compare-link.test.ts`。
- 同步对比页文档、任务双文档与 v0.13.41 发布说明；版本 bump 至 v0.13.41。

## [v0.13.40] - 2026-12-09

### 品牌库 Logo 补全 (feat / ui / docs)

- 为 `/brands` 品牌库补齐 **23 个品牌 Logo**，替换原先由品牌名生成的字母缩写方块；卡片与品牌索引双处展示。
- 新增 `app/lib/brand-logos.ts` 映射，全部资源位于 `public/images/brands/<slug>.webp`；统一裁白边、透明化、最长边 480 px，单文件普遍小于 30 KB。
- Logo 来源：13 个来自 Iconify / theSVG Color，10 个来自品牌官网、官方商店或经人工比对的公开品牌标识；来源与标准化流程记录在 `docs/brand-logos.md`。
- 品牌索引的 18×18 Logo 增加白色底片，修复 ASUS、Netgear、Redmi、Honor 等深色标识在暗色主题下不可见的问题。
- 新增 `brand-logo-<slug>` / `brands-index-logo-<slug>` 语义 ID 与 `tests/lib/brand-logos.test.ts`，确保每个品牌档案都有唯一存在的 Logo 文件。
- 同步 `docs/brand-logos.md`、`docs/README.md`、`docs/01-overview.md`、`docs/03-modules.md`、`docs/04-api.md`、`docs/05-user-guide.md`、`docs/wiki/Home.md`、README / README_EN、CITATION.cff、llms.txt、任务双文档与 v0.13.40 发布说明；版本 bump 至 v0.13.40。

## [v0.13.39] - 2026-12-09

### 第三方平台补齐机型图 (fix / data / docs)

- 从品牌官方商店、官方新闻稿、授权零售平台与跨地区商品页补充 **19 张真实白底产品图**：Netgear 5、Linksys 4、ASUS 3、Huawei 2、Honor 1、Tenda 2、TP-Link 2。
- 机型图映射从 104 张增至 **123 张**，覆盖 **123/166（74.1%）**；19 张图统一转为 900×900 WebP 并上传 Vercel Blob，逐一 HEAD 200、`content-type: image/webp`。
- 逐张人工核对机身形态、天线数量、接口布局与型号标识；拒绝 ASUS RT-BE68U（实际返回 RT-BE86U）、RT-BE36U、Xiaomi AX5400（实际为 Redmi AX5400）、Honor XD30 低清图等不可靠候选，继续回退品牌图。
- 修正两个非 ASCII 机型 ID：`honor-路由cd28` → `honor-router-cd28`、`honor-路由xd30` → `honor-router-xd30`，解决静态详情页 URL 编码后 404 的问题；同步图片对象与映射键。
- 图片来源口径从“仅官网”扩为“品牌官网 / 官方商店 / 授权零售平台”，README、README_EN、llms.txt、图片文档同步更新；未匹配机型仍不使用 AI 图或近似型号冒充。
- 同步 `docs/router-images.md`、`docs/tasks.md`、`docs/tasks-done.md`、`docs/README.md`、`docs/03-modules.md`、`CHANGELOG.md`、README / README_EN、CITATION.cff、llms.txt；版本 bump 至 v0.13.39。

## [v0.13.38] - 2026-12-09

### 2025–2026 机型补录与新品牌 (feat / data / docs)

- `data/routers.json` 从 155 款扩至 **166 款 / 19 个品牌**：新增 9 款 2026 机型与 2 款 2025 机型，WiFi 7 机型从 47 款增至 58 款。
- 2026 新增：ASUS ROG Strix GS-BE7200、Xiaomi Router BE7200 Pro、Huawei 凌霄子母路由 Q7 电线版、D-Link C36、TP-Link 大道 BE6400（TL-7DR6460）、Cudy WR5000、Keenetic Titan SE、Acer Connect Ovia T360 / T520；2025 新增 Xiaomi Router BE10000 Pro、D-Link DPN-BE7212GR。
- 新增 Cudy、Acer、Keenetic 三个三语品牌档案，品牌库从 20 个扩至 **23 个**（19 个已有在库机型、4 个持续收录），并补品牌配色与占位图回退。
- 新增 11 张 900×900 官方产品图并上传 Vercel Blob；机型图映射从 93 张增至 **104 张**，覆盖 **104/166（62.7%）**，11 张新图全部 HEAD 200。
- 同步 `public/data/routers.index.json`（166 条）、`docs/router-images.md`、README / README_EN、CITATION.cff、llms.txt、01/03/04/05 文档、OpenAPI 与任务双文档；版本 bump 至 v0.13.38。

## [v0.13.37] - 2026-12-09

### 品牌库与品牌介绍 (feat / docs / seo)

- 新增 `/brands` 品牌库：整理 20 个路由器品牌的定位、成立年份、总部/起源与三语介绍，其中 15 个已有在库机型、5 个为持续收录品牌。
- 品牌库按「已在库品牌 / 持续收录品牌」分组：有在库机型的品牌显示机型数并直达 `/routers?brand=`，暂无机型的品牌提供官网入口，避免空筛选。
- 导航、移动端底部栏与页脚新增「品牌」入口；首页品牌墙「查看全部品牌」改指向 `/brands`，品牌卡语义 ID 改为 `brand-showcase-card-<slug>`。
- `/brands` 输出独立 metadata、canonical、Open Graph、Twitter Card 与 `CollectionPage` + `ItemList` JSON-LD；sitemap 增加 `/brands`，`llms.txt` 与 README 事实同步。
- 新增品牌档案完整性测试（20 条档案、slug/brand 唯一、三语介绍与 https 官网），`check:i18n` 词条数提升至 299；单文件保持在 200 行以内。
- 同步 01/03/04/05 文档、OpenAPI、CHANGELOG、README / README_EN、CITATION 与 llms.txt；版本 bump 至 v0.13.37。

## [v0.13.36] - 2026-12-09

### 使用说明 (feat / docs / seo)

- `/usage` 从 4 个操作卡片扩展为完整在线指南：快速上手三步、查询筛选排序、详情与 16 行规格、对比与分享、7 项个性化设置、数据隐私、移动端无障碍与 6 条 FAQ，并与 `docs/05-user-guide.md` 对齐。
- 页面拆分为 `usage-content.tsx`（布局与语义 ID）、`usage-sections.tsx`（章节/步骤/FAQ 渲染）与 `usage-guide-data.ts`（章节配置），保持源码文件不超过 200 行；新增 `usage-*` 锚点与逐条列表 ID，便于调试和深链定位。
- 补齐简体中文、繁体中文、英文三套 `usage.*` 词条，`check:i18n` 词条数由 210 提升至 273，键集合一致。
- 更新 `/usage` metadata、canonical、Open Graph、Twitter Card 与 `FAQPage` JSON-LD，补全查询/筛选/对比/隐私相关关键词。
- 新增使用说明组件测试，锁定章节条目数、提示区、FAQ `details` 与语义 ID；同步用户指南至 1.3，版本 bump 至 v0.13.36。

## [v0.13.35] - 2026-12-09

### 列表卡片主图 (fix)

- 修复列表卡片产品主图未铺满图台的视觉 bug：移除图片内边距与径向渐变/网格背景，图台改为全幅白底，图片以 `object-contain` 填满容器。
- 紧凑密度下图台不再强制 `0.75rem` 内边距，避免切换密度后再次出现白边。
- 更新 `RouterCardMedia` 组件测试，锁定 `h-full` / `w-full` / `bg-white` / 无内边距的铺满约束；同步原型组件规范。
- 版本 bump 至 v0.13.35。

## [v0.13.34] - 2026-12-09

### 官网机型图 (feat / fix)

- 通过腾达商城商品接口补齐 5 款官网主图：AC10、AC21、AC23、AX12、MW6；Honor 路由 4 使用中国官网产品列表白底图；ASUS ROG GT-AX6000 使用 ROG 官网产品图。
- 映射覆盖提升至 93/155（60.0%）；93 个映射对象全部 HEAD 200 且 `content-type: image/webp`。
- 修正映射统计口径：移除无对应数据 id 的 `h3c-magic-nx15000` 孤儿映射项，使映射键与数据一一对应。
- 拒绝 AX3000/AX1800 的近似型号主图（官方仅有 AX3000 Pro / AX3），继续使用品牌图回退，不拿不同型号冒充。
- `docs/router-images.md` 同步来源、覆盖明细与限制，版本 bump 至 v0.13.34。

## [v0.13.33] - 2026-12-08

### 官网机型图 (feat / fix)

- 新增或替换 22 张官网产品图并上传 Vercel Blob：Xiaomi 10 款、Redmi 5 款、ASUS 3 款、H3C 2 款、Honor 1 款、Netgear RS700S 1 款；映射覆盖从 65/155 提升到 86/155（55.5%）。
- 小米/红米改从米家百科 `realIcon` 与小米全球站 JSON-LD 取官方图；Honor 使用全球官网产品列表图；ASUS TUF-BE3600 修正为官网 CDN 正确产品图；Netgear RS700S 修正为官网 `og:image` 塔式主图。
- 拒绝并剔除错误候选：ASUS 功能宣传图、ZTE 新闻配图/蓝底星空图、华为白色 AX3 系列（无法确认 AX3 Pro/WS7200）、Tenda 二维码图；RS300 图与 RS700S 完全重复，不登记并删除误传对象。
- 87 个映射对象逐一 HEAD 校验，全部 HTTP 200 且 `content-type: image/webp`；`docs/router-images.md` 同步来源、明细与限制，版本 bump 至 v0.13.33。

## [v0.13.32] - 2026-12-07

### GitHub 仓库 SEO/GEO (docs / seo)

- 重写中英文 README：补齐一句话定位、数据概览、核心功能、线上截图、环境与安装、数据更新、项目结构、技术栈、6 条 FAQ、AI 可引用事实与引用格式。
- 新增 `CODE_OF_CONDUCT.md`、`SECURITY.md`、`CITATION.cff`、`.github/release.yml` 与 `docs/release-template.md`，建立社区健康文件与结构化 Release Notes 流程。
- 新增 `docs/github-seo.md` 与 `docs/wiki/`，记录关键词分层、仓库元数据、优化前后对比、验收命令与效果评估边界。
- 新增 1280×640 社交预览图 `docs/assets/github-social-preview.png`、站点 `public/og-image.png` 与 `public/llms.txt`；`app/layout.tsx` 增加 Open Graph 图、`summary_large_image` 与 `llms.txt` alternate 链接。
- 仓库 About、homepage 与 Topics 已更新，Wiki 设置已请求；社交预览上传与 Wiki 首启仍需在 GitHub 网页完成。

### 文档 (docs)

- 全量校准 README、01~07、部署/API/FAQ/覆盖率/机型图/任务文档与 `openapi.yaml` 的版本口径、目录结构、依赖版本和示例命令。
- 修正功能规范中与实现不一致的场景：排序方向、下拉搜索/高亮、机型图默认值、评价、错误边界、常量、主题、i18n 与 SEO。
- 同步原型规范：卡片 5:4 图台、紧凑密度四列 16:9、三语设置入口、Toast/骨架屏等原型专属说明，并补充原型基线声明。


## [v0.13.31] - 2026-12-06

### 变更 (feat)

- 产品卡片规格区第四项由「价格区间」改为「闪存 (Flash)」，数据源从 `price_range` 切换为 `flash`，复用既有三语词条。
- 路由器列表改为产品图主导：桌面三列 5:4 白底图台，品牌与 WiFi 标准叠图展示，型号与规格信息下沉到图台下方；紧凑密度保持四列并切换为 16:9 图台。
- 关闭机型图偏好时图台继续显示中性占位图，避免卡片高度跳变；拆出 `RouterCardMedia` 并新增组件测试，改动源码均 ≤200 行。

## [v0.13.29] - 2026-12-02

### 官网机型图 (feat)

- 通过 Vercel Blob Public Store `router-spec-blob` 托管官网机型白底图，统一 900×900 WebP；已上传 66 张、命中 65 个机型，未命中型号继续回退品牌图，不用第三方图冒充官网图。
- 列表卡片新增 56px 紧凑缩略图，详情页与快速预览改为 1:1 白底 `object-contain`；机型图默认开启，可在设置中关闭。
- `next.config.ts` 增加 Blob 域名 `remotePatterns` 与 CSP `img-src` 白名单；机型详情 OpenGraph / Twitter / Product JSON-LD 同步使用官方图。
- 新增 `docs/router-images.md`，记录存储、覆盖率、官网匹配流程与未覆盖型号原因。

### 修复 (fix)

- 修复全站 canonical / hreflang / sitemap / JSON-LD / 分享链接默认域名指向已失效的 `router.ewuse.com`，统一为真实生产域名 `https://router.appti.cn`。
- 修复用户评价在渲染期读取 LocalStorage 导致的 hydration 不一致；改用 `useStoredState` 挂载后恢复，并限制单机型最多保留 50 条评价。
- 修复本地存储切换 key 时可能把旧值写入新 key 的问题；`useStoredState` 仅在当前 key 完成恢复后回写。
- 修复对比集合中已下架机型 id 继续占用名额、与对比栏数量不一致的问题。
- 修复列表空结果时仍显示「显示 1-0 共 0 个结果」的计数错误。
- 修复路由卡片按钮嵌套在 `<a>` 内造成的无效交互结构，拆为独立链接与按钮。
- 修复移动端菜单收起后仍可键盘聚焦的问题，增加 `invisible` / `aria-hidden`。
- 生产环境 CSP 由 Report-Only 切换为强制执行（开发环境保留报告模式），并保留内联主题脚本所需的 `unsafe-inline`。

### 性能 (perf)

- 机型详情页增加 `generateStaticParams`，构建期预渲染全部机型页面（164 个静态页），未登记 id 直接 404。
- 快速预览移除隐藏弹窗图片的 `priority` 预加载；排序改为方向因子比较，保持稳定排序且不修改原数组。
- 升级 Tailwind CSS / `@tailwindcss/postcss` 至 4.3.5，修复 `cross-spawn`、`tar`、`minimatch` 供应链告警，`npm audit` 归零。
- 将 277 行机型图映射压缩为 84 行工厂式映射；拆分 214 行列表卡片为 `router-card` + `router-card-specs`，源码文件全部 ≤200 行。

### 无障碍与规范 (a11y / refactor)

- 补齐 Search / Menu / Breadcrumb / Router list / Notifications / Skip link 等无障碍标签的三语词条，移除硬编码英文。
- 列表卡片、筛选区、结果计数、机型图片等补充语义化 kebab-case ID，容器与动态实例保持唯一。
- 规格表与对比表补 `scope="row"`，对比移除按钮补语义化 label，Toast 容器保留 `aria-live`。

### 布局与体验 (feat / fix)

- 全站内容宽度统一为 1280px 单一令牌 `--content-max-width`：修复首页 Hero 内层 896px、对比页热门路由器 672px、404 内层 576px 等窄容器，五个页面主内容实测均为 1216px（容器内宽）。
- 根元素启用 `scrollbar-gutter: stable`，消除页面有无滚动条时 15px 的横向跳动，导航 / 正文 / 页脚始终对齐。
- 新增 `PageBreadcrumb` 共享组件，列表、详情、对比、使用说明、免责声明统一面包屑结构与间距；使用说明 / 免责声明移除独立返回箭头。
- 修复移动端排序控件被折叠筛选面板裁切、无法使用的问题：筛选与排序并排常驻，筛选面板独立展开；移除折叠态残留的空白卡片。
- 移除详情页「用户评价」重复标题；评价表单在移动端改为纵向堆叠；免责声明正文限制可读行宽并增加行高。
- 提升暗色模式次要文字对比度（首页 Hero / 特色 / 品牌、列表计数、页脚等），并将使用说明「顶部导航栏」改为设备无关表述。
- 重构首页「品牌一览」视觉：移除 15 张重复的通用路由器占位图，改为品牌配色渐变卡片，以中英文品牌名、机型数量建立信息层级；新增品牌数量眉标与胶囊式「查看全部品牌」入口，并补齐三语数量文案。
- 重构路由器列表卡片为数据优先布局：去掉重复的 4:3 占位大图，改为品牌色顶条 + 紧凑品牌标识；补充无线速率与价格区间，对比/快速预览改为常驻可点击按钮，「查看详情」不再仅在悬停时出现；桌面端网格改为 4 列，并修复空结果状态在浅色模式下误用深色的问题。

## [v0.13.28] - 2026-11-29

### 文档与版本同步 (docs / chore)

- 全面校准 01~07 模块文档、`openapi.yaml`、根 README 双语、贡献指南、部署 runbook、任务文档与原型/规范的版本戳，消除 `v0.13.24`~`v0.13.27` 并存漂移。
- 按代码实测更正 Node 版本、数据路径、页面容器、价格解析、存储失败提示、安全响应头、`?lang=`、覆盖率阈值与 CI 门禁顺序；冻结快照保持原样。
- 修复 `package-lock.json` 依赖版本字段被误写为应用版本号的问题，并同步根版本为 v0.13.28；运行时代码未变更。

## [v0.13.27] - 2026-11-29

### 布局 (fix)

- 新增 `.page-container` 统一内容容器类（最大宽度 1280px、水平居中、16/24/32px 响应式边距），作为全站宽度与边距单一来源；与 Tailwind `max-w-7xl` 及 `px-4 / sm:px-6 / lg:px-8` 等价。
- 主布局 `main` 去除 `container` 的断点宽度限制改为全宽外层；首页各区块、路由器列表、详情、对比、使用指南、免责声明、404 与错误页统一改用 `.page-container`，消除宽屏下正文比导航偏宽、移动端双层 padding 导致偏右缩进的问题。
- 页头、页脚、对比悬浮栏、移动菜单同步改用统一容器，确保导航、正文、列表与卡片在桌面及移动端横向对齐一致。

## [v0.13.26] - 2026-11-29

### 文档与工程门禁 (chore / ci)

- 校准任务文档中的 Node 版本、文档链接数量与终态时间；两份任务清单完成最终同步。
- 修复 `docs/02-deployment.md`、`docs/tasks.md`、`docs/tasks-done.md` 与 `tsconfig.json` 的 Prettier 格式问题，恢复 `format:check` 全绿。
- 版本号同步至 v0.13.26；运行时代码未变更。

## [v0.13.25] - 2026-11-29

### 可靠性 (fix)

- 新增 `app/error.tsx` / `app/global-error.tsx`，并在 `ErrorBoundary` 外包裹路由 key，错误态不再跨路由残留。
- 存储写入失败由 `use-stored-state.ts` 派发统一事件，`ToastProvider` 统一提示，消除偏好静默丢失。

### 架构与安全 (refactor / chore)

- 全量数据从 `public/data/routers.json` 迁至 `data/routers.json`，仅服务端 import，不再对外暴露整库端点。
- Node 版本统一为 `22.23.5` LTS（`.nvmdrc` / `package.json engines` / CI），新增多阶段 `Dockerfile`。
- 增加 CSP Report-Only、`X-Content-Type-Options`、`Referrer-Policy`、`Permissions-Policy` 等安全响应头。
- 删除 `APP_VERSION` 重复常量，版本号改为 `package.json` 单一来源；WiFi 标准筛选项改为从索引数据实算。
- 规格表桌面/移动行定义与对比页面包屑收敛为单一来源；排序下拉收敛为单一回调；价格解析避免型号数字误判。

### SEO 与工程门禁 (feat / ci)

- 增加 `?lang=` 三语链接与 `hreflang` / `alternates.languages`，`openGraph.locale` 改为 `zh_CN`。
- 新增 `scripts/check-doc-links.mjs`、`npm run lint:docs`，CI 增加文档链接与 `format:check` 门禁。
- 补 `CONTRIBUTING.md` 与 `docs/DEPLOYMENT_RUNBOOK.md`，README 双语文案与 16 行规格、动态词条数口径对齐。

## [Unreleased] - 2026-11-09

### 安全与工程基线 (security / chore)

- `next` / `react` / `eslint-config-next` 升级到 `16.4.5` / `19.3.1` 安全版本线，恢复 `package-lock.json`，补充 `engines.node`。
- 移除未使用的 `motion`、`@radix-ui/react-tooltip`、`@radix-ui/react-separator` 依赖；删除 `next.config.ts` 中未使用的远程图片白名单。
- 新增 CI 门禁（`npm ci` + `npm audit` + 数据索引一致性 + 三语校验 + ESLint + Stylelint + typecheck + 测试覆盖率 + build）、husky/lint-staged、Prettier/Stylelint 配置；`set-state-in-effect` 由全局关闭改为逐处豁免 + 警告。

### 架构与性能 (refactor)

- 新增 `scripts/build-router-index.mjs` 生成 `public/data/routers.index.json`（155 条 / 81 KB，源数据 222 KB）；所有客户端组件改用精简索引，全量数据仅存于服务端模块。
- 首页、详情页、对比页改为服务端取数并以 props 下发；筛选/排序/分页抽为 `app/lib/router-query.ts` 纯函数。
- 品牌配色、渐变与主图配置收敛到 `app/lib/brand-config.ts`；导航配置由 `NAV_LINKS` / `NAV_ICONS` 单一来源派生。

### 修复 (fix)

- 4 个 Context 改为挂载后恢复本地偏好，消除 SSR/CSR hydration 不一致。
- 全站 SEO 元数据、sitemap、robots、JSON-LD 改用 `NEXT_PUBLIC_SITE_URL`；移除不存在的 OG 图 / favicon 与未核实的组织地理信息。
- 修复页码越界空白、URL 品牌参数同步与白名单、设置即时生效、页脚 `{count}` 与统计数字、分享链接落地与失败提示、未知详情页 404、重复 DOM id、对比状态竞态、QuickView `cpu` 空值、外链协议白名单与 `navigator.share` 未处理拒绝。
- 页脚统一展示 `V{semver} · build {yymmddhhmm}`，版本号与 build 编号由构建期注入。

### 国际化与测试 (feat / test)

- i18n 补齐繁体中文（台湾用语），语言优先级简中 → 繁中 → 英文；语言包按命名空间拆分至单文件 ≤200 行；新增 `scripts/check-i18n.mjs` 校验三语 179 个词条。
- 新增 Vitest 25 个用例覆盖存储校验器、价格解析、筛选排序分页、版本格式、语言配置与站点域名。

---

## [v0.13.24] - 2026-08-13

### 重构 (refactor)

- 拆分 `settings-dialog.tsx`（226→116 行）：将 Switch/Select/Segmented/SettingRow 抽离至
  `components/settings/controls.tsx`，满足单文件 ≤200 行规则，公开 API 不变。

### 修复 (fix)

- `router-card.tsx`：删除未使用的 `getBrandColor` 死代码，品牌配色/渐变映射提升为模块级常量，
  避免每次渲染重建；`cpu` 字段加空值保护（`?.split('(')[0] ?? '—'`），防止数据缺失时整卡崩溃。
- `json-ld.tsx`：移除硬编码的虚假 `aggregateRating`（4.5/10，非真实聚合评分，存在 Google 富媒体
  处罚风险）；`highPrice` 改用真实价格区间上限（`parsePriceHigh`），替代虚构的 `*1.5`。
- `parse-price.ts`：新增 `parsePriceHigh` 解析价格区间上限。

## [v0.13.23] - 2026-08-10

### 重构 (refactor)

- 全量复核页面/区块/交互主容器语义化 `id`：布局（`site-header`/`mobile-nav`/`main-content`/
  `site-footer`）、页面（`home-page`/`routers-list-page`/`router-detail-page`/`compare-page`/
  `disclaimer-page`）、区块与各 section（`hero-section`/`stats-section`/`features-section`/
  `featured-section`/`brand-showcase-section`/`router-hero-section` 等）。
- 补齐 `routers-content.tsx` 列表结果区 `id="routers-result-meta"`，覆盖此前遗漏的语义容器。
- 纯装饰性叶子 `div`（无语义、仅为 Tailwind 布局）保持不加 `id`，避免 id 膨胀与潜在重复。

### 文档 (docs)

- 全项目版本戳同步至 v0.13.22。

## [v0.13.19] - 2026-08-10

### 功能 (feat)

- 设置面板扩展：应用设置新增「默认排序」（日期/价格/型号）、「每页数量」（12/24/48）、「紧凑密度」、「减少动画」四项，全部持久化至 LocalStorage。
- `reduceMotion`/`compactDensity` 经 `<html>` 的 `data-*` 属性由全局 CSS 生效；i18n 补 `settings` 块文案。

## [v0.13.18] - 2026-08-09

### 工程 (chore)

- 版本号同步至 v0.13.18：结构化数值字段（`ram_mb`/`wireless_speed_mbps`/`port_specs`/`antennas_count`/`dimensions_mm`/`weight_g`）与「商品型号主图」设置开关已在 v0.13.16 落地，设置面板扩展（默认排序/每页数量/紧凑密度/减少动画）见 v0.13.19。

## [v0.13.17] - 2026-08-09

### 修复 (fix)

- 修复设置对话框 i18n 路径 bug：`settings-dialog.tsx` 引用顶层 `settings.title`/`settings.showModelImage`/`settings.showModelImageDesc`，但字典中这些键位于 `footer.settings` 下，导致中英文均显示原始 key。在 en/zh-CN 字典新增独立顶层 `settings` 块修复。
- 修复 `toast.dismiss` 缺失：en 字典缺此键，英文环境 toast 关闭按钮显示原始 key；补 `dismiss: 'Dismiss'`。
- 全文档体系版本戳同步至 v0.13.17。

## [v0.13.16] - 2026-08-09

### 数据 (feat)

- `app/lib/types/router.ts` 的 `RouterSpec` 接口新增结构化数值字段（保留原文本字段 `ram`/`ports`/`wireless_speed`/`antennas`/`dimensions`/`weight` 以兼容展示）：
  - `ram_mb?: number`（内存，GB→MB 换算）
  - `wireless_speed_mbps?: number`（无线合计速率，解析 BE/AXE/AX/AC 前缀数字）
  - `port_specs?: PortSpec[]`（`PortSpec = { count, speed, type }`，`type: WAN|LAN|WAN/LAN|USB|SFP|Console`）
  - `antennas_count?: number`、`dimensions_mm?: [number,number,number]`、`weight_g?: number`
- `scripts/struct-fields.cjs` 从现有文本字段批量解析并写入上述字段：155 款中 `ram_mb`/`port_specs`/`dimensions_mm`/`weight_g` 全覆盖；`wireless_speed_mbps` 151 款（4 款无 Wi-Fi 机型如 EdgeRouter X / UDM-Pro 网关合理留空）；`antennas_count` 143 款（12 款内置/无天线机型合理留空）。
- 全文档体系版本戳同步至 v0.13.16。

### 修复 (fix)

- 修复分享按钮复制文本缺少应用链接：`use-share.ts` 的 `copyToClipboard` 原仅复制宣传文案，现追加当前站点地址（`window.location.origin`），多环境分享链接均可正确落地。

### 功能 (feat)

- 新增「商品型号主图」开关（应用设置，默认关）：`SettingsContext` 持久化至 `localStorage['routerspec_settings']`，`SettingsDialog` 齿轮入口置于 Header；开启时详情页与快速查看以品牌图（`getRouterImage`）作为型号主图，关闭时回退中性占位图 `placeholder-router.svg`。配套 `constants.LOCAL_STORAGE_KEYS.SETTINGS`、`storage.ts` 的 `settingsStorage`/`AppSettings`，以及 i18n `settings.*` 命名空间（中/英）。

## [v0.13.15] - 2026-08-09

### 工程 (chore)

- 版本号同步至 v0.13.15：因连续发布 bump，`RouterSpec` 结构化数值字段的类型定义（`ram_mb`/`wireless_speed_mbps`/`port_specs`/`antennas_count`/`dimensions_mm`/`weight_g`）与 `scripts/struct-fields.cjs` 解析脚本在本阶段就绪，具体数据回填与功能完善见 v0.13.16。

## [v0.13.14] - 2026-08-09

### 修复 (fix)

- 修复 404 页面 i18n 键错误：`not-found.tsx` 改用 `notFound.message`/`notFound.backHome`/`notFound.backToList`。
- 修复翻译回退逻辑缺陷：`translation-context.tsx` 的 `t()` 缺失键时正确回退 `defaultLocale`（显式 `undefined` 判定替代 `||` 短路）。
- 消除 3 处 ESLint warning：`theme-context`/`translation-context` 的 `useMemo` 依赖项补全；`brand-showcase-section` 原生 `<img>` 替换为 `next/image`。

### 数据 (feat)

- `routers.json` 数据量 151 → 155：补全 2 款缺失 `features`、修正 `ubiquiti-edgerouter-x`（有线路由）简介、新增 Tenda AX12/AC21 与 MikroTik Audience/cAP ax 共 4 款真实中端机型；全字段覆盖率维持 24/24。
- 新增 `scripts/fill-gaps.cjs`、`scripts/check-gaps.cjs`；重建 `scripts/bump-version.cjs`（支持入参）。

## [v0.13.13] - 2026-08-09

### 文档 (docs)

- README 美化：顶部新增 `public/logo.svg` 项目横幅；「支持的品牌」表格改为 16 个品牌官方 logo（`public/images/routers/*.svg`）居中对齐图片网格，提升可读性。

## [v0.13.12] - 2026-08-09

### 文档 (docs)

- 去除 README / README_EN 技术栈描述与开发部署命令（npm install/dev/build/start/lint、Node 环境要求、框架徽章），openspec/project.md 删除「技术栈」节与「开发指南」中的部署步骤。
- README、README_EN 新增在线演示地址 [https://router.ewuse.com/](https://router.ewuse.com/)。

## [v0.13.11] - 2026-08-09

### 文档 (docs)

- 新增 `scripts/complete-data.cjs` 数据补全脚本：为 `public/data/routers.json` 批量补全 `image`（品牌主图回退）、`product_url`（品牌官网）、`status`（`release_year < 2020` 判定 `discontinued` 否则 `active`）、`description`（标准化模板生成）；并对 `wifi_standard` 与 `features` 做同义词归一。
- `app/lib/types/router.ts` 的 `RouterSpec` 接口新增 `status: RouterStatus`（`'active' | 'discontinued'`）字段，与数据补全脚本输出对齐。
- 全文档体系版本戳同步至 v0.13.11（文件头注释、package.json、APP_VERSION、README/README_EN 徽章与版本段、openspec/project.md、prototype 三件套）。
- 修正 `app/lib/constants.ts` 文件头版本注释（v0.13.10 → v0.13.11），与 `APP_VERSION` 取值对齐。

## [v0.13.10] - 2026-08-09

### 修复 (fix)

- 修复首页 i18n 键路径错误：品牌展示区文案 `home.brandShowcase.*` 改为 `brandShowcase.*`，与字典（`en.ts`/`zh-CN.ts` 顶层键）对齐，消除标题/副标题/"查看所有品牌"显示原始 key 的问题。
- 修正 CHANGELOG v0.13.8 关于 `home.brandShowcase` 的描述，统一为正确键名 `brandShowcase`。
- 修复 `app/components/ui/dropdown-menu.tsx` 中 6 处弃用的 `React.ElementRef`，替换为 `React.ComponentRef`。

### 重构 (refactor)

- 拆分 `app/page.tsx`（原 245 行）首页为五个语义独立区块组件，置于 `app/components/home/`：`hero-section`、`stats-section`、`features-section`、`brand-showcase-section`、`featured-section`，并提取复用展示组件 `stat-card`、`feature-card`，使页面入口降为纯组装层（<60 行）。

## [v0.13.9] - 2026-08-09

### 功能 (feat)

- `public/data/routers.json` 新增 18 款 WiFi 7 路由器（总数 133 → 151），覆盖 TP-Link/ASUS/Netgear/Xiaomi/Redmi/Huawei/H3C/ZTE/Honor/Mercusys/Ruijie/Ubiquiti 等品牌，含 Deco BE85/BE75、RT-BE58U/TUF-BE3600/ZenWiFi BT10、Nighthawk RS200/RS300、U7 Pro/Pro Max 等真实在售机型，字段完整（含 `brand_zh`/`name`）。
- 修正数据错误：原误标为 WiFi 7 的 `Linksys Velop AX4200` 改回 `WiFi 6E`。
- 全文档体系版本戳同步至 v0.13.9。

## [v0.13.8] - 2026-08-09

### 功能 (feat)

- 新增首页品牌展示区（BrandShowcase）：以主图 + 中文品牌名 + 英文品牌名 + 机型数量展示全部 15 个品牌，点击跳转 `/routers?brand=<品牌>` 进行筛选。i18n 新增 `home.brandShowcase`（中文/英文）。
- `/routers` 页支持通过 URL `?brand=` 参数初始化品牌筛选（`page.tsx` 读取 `searchParams`、`RoutersContent` 新增 `initialBrand` prop），使品牌展示区跳转可直达对应品牌机型列表。
- `public/data/routers.json` 补充 37 款新型号（总数 96 → 133），覆盖 TP-Link/ASUS/Netgear/Linksys/Xiaomi/Redmi/Huawei/H3C/ZTE/Honor/Mercusys/Tenda/Ruijie/Ubiquiti/MikroTik 各品牌，字段完整（含 `brand_zh`/`name`）。
- 修正数据错误：原 Linksys 品牌下错配的 `Archer BE900`（TP-Link 型号名）改为真实 `Linksys Velop` 系列，消除品牌错配。

## [v0.13.7] - 2026-08-09

### 文档 (docs)

- 落地 `scripts/update-version.js`（规则要求），参数化统一升级最小版本号，覆盖 app 源码头注释、`package.json`、`APP_VERSION`、`README`/`README_EN` 徽章与版本段、`openspec/project.md` 版本与设计规范清单版本戳、`prototype/` 三件套与 README 版本戳。
- 将全文档体系（含此前遗漏的 `openspec/project.md`、prototype 三件套）同步至 v0.13.7，补齐 v0.13.6 时文档版本滞后的缺口。

## [v0.13.6] - 2026-08-09

### 功能 (feat)

- 为 `public/data/routers.json` 全部 96 款路由器补充 `brand_zh`（中文品牌名）与 `name`（完整型号名）字段，完善品牌与型号数据维度。
- `app/lib/types/router.ts` 的 `RouterSpec` 接口新增 `brand_zh`、`name` 字段。
- 界面展示升级：卡片徽章、详情页标题/面包屑、规格表、快览弹窗、对比表头/对比条、热门对比卡片均改为显示中文品牌名（`brand_zh`）与完整型号名（`name`）。
- 搜索（`routers-content.tsx`）同时匹配中文品牌名与完整型号名。
- 清理 `router-card.tsx` 中 `getBrandGradient`/`getBrandColor` 永不命中的中文品牌键死代码，按英文 `brand` 补全 15 个品牌配色映射。

## [v0.13.5] - 2026-08-09

### 文档 (docs)

- 同步 `openspec/project.md` 与 `prototype/` 三件套设计规范（`design-system.md`、`component-library.md`、`interaction-standards.md`、`README.md`）版本戳至 v0.13.5。
- 去除文档中路由器数量硬编码（103 款）：`openspec/project.md`、`prototype/component-library.md` 改为由 `app/lib/data.ts` 动态计算，与设计稿 `hero.badge` 模板一致。
- 修正 `openspec/project.md` 目录结构重复的 `app/` 根块，更新"设计规范文档"清单将主原型更新为 `prototypes.html`。
- 修正 README 版本段与徽章版本不一致（v0.13.3/v0.13.4 → v0.13.5），原型指引指向主原型 `prototypes.html`。
- 同步 `openspec/coverage-analysis.md` 版本与执行日期。

## [v0.13.4] - 2026-08-09

### 修复 (fix)

- 数据清洗：移除 `public/data/routers.json` 中 7 个重复路由器条目（同 id 冗余录入），数据库由 103 条降至 96 条。
- 消除硬编码数量：首页统计卡片、Hero 徽章、SEO description、JSON-LD 的"103 款/15 品牌"改为从 `routers.length` / `brands.length` 动态计算，遵循单一数据源原则。
- i18n `hero.badge`、`stats.routers` 文案改造为支持 `{count}` / `{brands}` 动态插值的模板。

## [v0.13.3] - 2026-08-09

### 修复 (fix)

- 补全所有路由器主图：新增 15 个品牌的本地主图 SVG（`public/images/routers/*.svg`，深色风格、品牌配色、离线可用）。
- `router-images.ts` 品牌回退映射覆盖全部 15 个品牌（新增 H3C、ZTE、Honor、Mercusys、Tenda、Ruijie、Ubiquiti、MikroTik），消除此前 8 个品牌落占位图的问题。
- 移除对外部 Unsplash 图片的依赖，主图解析统一走品牌级本地 SVG，确保 103 款路由器均有明确主图。

### 原型 (prototype)

- 完善高保真原型：新增 `prototypes.html`（单页应用式可交互原型，含首页/列表/详情/对比/使用说明/免责/404/错误边界 + 快速预览弹窗，带动效与真实数据）。
- 新增 `wireframes.html` 组件库规范（基础/复合/业务组件可交互预览 + 使用规则）。
- 新增 `router-detail.html`、`compare.html` 独立高保真页面原型。
- 更新 `prototype/README.md` 文件清单与索引；同步规范文档头部版本至 v0.13.3。

## [v0.13.2] - 2026-08-09

### 修复 (fix)

- 修复浅色模式不生效：在 `app/layout.tsx` 注入同步主题初始化脚本，SSR 阶段即按 `localStorage` 应用主题，消除首屏空窗与浅色表现异常。
- `theme-context` 切换主题时同步 `root.style.colorScheme`，原生控件/滚动条跟随浅色。

### 重构 (refactor)

- 拆分超过 200 行的 `translations.ts`（481 行）为按语言分包：`app/lib/i18n/en.ts`、`app/lib/i18n/zh-CN.ts`、`app/lib/i18n/types.ts`，`translations.ts` 改为 barrel。
- 提取 `parsePrice` 到独立 `app/lib/parse-price.ts`（修复 `json-ld.tsx` 中 use-before-define 且使文件降至 200 行内）。
- `toast-context` 废弃的 `String.prototype.substr` 改为 `slice`。
- `comparison-context` 方法用 `useCallback` 包裹，避免每次渲染重建引用（符合 openspec 性能优化要求）。

### 规范对齐

- 统一所有文件头部版本注释、`package.json`、`constants.ts`、`APP_VERSION` 至 `v0.13.2`。
- `openspec/project.md` 目录结构与实际对齐（`app/` 前缀、移除不存在的 `use-mobile.ts`、补充 `i18n/`、`parse-price.ts`）。
- 同步 `openspec/`、`prototype/` 文档版本号至 `v0.13.2`。

## [v0.13.1] - 2026-08-09

### 修复 (fix)

- 统一项目目录所有代码文件头部的多行块注释（`/** */`）为单行 `//` 格式。

## [v0.13.0] - 2026-08-09

### 修复 (fix)

- 修复分享按钮 `t('share')` 缺失翻译键导致渲染 undefined 的问题（改用 `share.label`）。
- 修复对比页错误的 `transition-hover` 样式类名（改为 `transition-colors`）。
- 修复 404 页 `window.history.back()` 三元表达式语句触发的 `no-unused-expressions` lint 错误（改为 if/else）。
- 修复对比内容组件引用的模块路径别名 `@/compare/*`（改为相对路径 `./`）。

### 重构 (refactor)

- 拆分超过 200 行的源码文件为合理模块：
  - `header.tsx` → 提取 `nav-links.tsx`、`mobile-menu.tsx`。
  - `search-filters.tsx` → 提取 `mobile-filter-panel.tsx`、`sort-controls.tsx`。
  - `compare-content.tsx` → 提取 `compare-row.tsx`、`popular-routers.tsx`。
- 移除 `search-filters` 冗余的 `brands`/`wifiStandards` props，统一使用 `ROUTER_BRANDS`/`WIFI_STANDARDS` 常量。

### 国际化 (i18n)

- 消除 UI 硬编码中英文文本，主页 hero/stats/features/featured、语言切换器、错误边界、页脚统计与版本号、卡片 toast 全部改用 `t()` 翻译键。
- 新增翻译键：`hero.badge`、`stats.*`、`whyChoose.*`、`lang.*`、`list.resultCount`、`list.showing`、`footer.stats.*`、`error.retry`、`toast.compare*`。
- 补充 en/zh-CN 双语对称键，确保多语言切换全覆盖。

### 文档 (docs)

- 统一所有文件头部版本注释、`package.json` 与 `constants.ts` 的 `APP_VERSION` 至 `v0.13.0`。
- 新增本 CHANGELOG。

### 规范对齐

- 代码对齐 `openspec/` 与 `prototype/` 规范（品牌色、圆角、触控目标、aria 标签、国际化禁止硬编码）。

---

## [v0.12.0] 及之前

历史发布记录见 Git 提交历史。
