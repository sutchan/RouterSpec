# GitHub 仓库 SEO / GEO 方案与验收记录

> 适用范围：`sutchan/RouterSpec` 的 GitHub 仓库页面、README、Release、Wiki、社交预览与知识库入口。
> 基线采集：2026-12-07；代码基线：`v0.13.32`；仓库可见性：**Private（保持私有）**。

## 1. 目标与边界

### 1.1 目标检索意图

| 检索意图        | 代表性查询                                       | 页面承接位置                        |
| --------------- | ------------------------------------------------ | ----------------------------------- |
| 品牌 / 项目名   | `RouterSpec`、`sutchan RouterSpec`               | 仓库名、About、README H1            |
| 路由器参数查询  | 路由器参数、路由器硬件规格、路由器配置表         | About、README 简介、项目事实        |
| 路由器对比      | 路由器对比、4 款路由器对比、同价位路由器         | README 功能、FAQ、Release Notes     |
| WiFi 标准选购   | WiFi 7 路由器、WiFi 6 路由器、WiFi 7 参数        | About、Topics、README 数据概览      |
| 品牌 / 型号长尾 | 华硕路由器参数、小米路由器对比、2.5G 网口路由器  | 详情页、数据文件、README 示例       |
| 技术 / 开源实现 | Next.js 路由器网站、TypeScript 路由器数据库、MIT | README 技术栈、Topics、CITATION.cff |
| 数据与图片来源  | 路由器官网白底图、路由器数据来源、Vercel Blob    | README FAQ、`docs/router-images.md` |

### 1.2 重要前提：私有仓库的 SEO 边界

仓库当前为 **Private**，GitHub 会对私有仓库页面返回 `noindex`，Google/Bing 等公共搜索引擎不会收录，生成式引擎也无法直接抓取仓库正文。因此本次优化的实际收益是：

- 改善 GitHub 站内搜索、仓库首页可读性与分享卡片；
- 为 Slack / Teams / 飞书等链接 unfurl 提供标题、描述和社交预览图；
- 为仓库未来转公开做好关键词、结构化内容与引用文件准备；
- 通过公开站点 `router.appti.cn` 的 `llms.txt`、OG 图和 JSON-LD 承担对外 SEO/GEO。

**不建议仅为 SEO 把仓库转为 Public**；如未来转公开，需要重新做收录与排名基线。

## 2. 优化前后对比

| 项目              | 优化前                                                           | 本次设置                                                                                                                                                                                                                                                    | 状态       |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| 仓库名称          | `RouterSpec`                                                     | 保持 `RouterSpec`：已同时包含 Router + Spec，改名会破坏已有链接与 clone 地址                                                                                                                                                                                | 保持       |
| About 描述        | `路由器规格大全`（11 字，未覆盖对比、WiFi、技术栈）              | `RouterSpec（路由器规格大全）— 230 款路由器硬件参数查询、16 行核心规格对比与官网机型图。覆盖 WiFi 7/6/6E、54 个品牌，支持筛选、快速预览、三语界面。Next.js + TypeScript，MIT 开源。在线：https://router.appti.cn`                                           | 已更新     |
| Homepage          | `https://router.ewuse.com`（已失效）                             | `https://router.appti.cn/`（真实生产站点）                                                                                                                                                                                                                  | 已更新     |
| Topics            | 5 个：`network`、`router`、`specification`、`typescript`、`wifi` | 18 个：`router`、`wifi`、`wifi7`、`wifi6`、`network`、`networking`、`hardware`、`router-comparison`、`router-specs`、`tech-specs`、`home-network`、`nextjs`、`typescript`、`tailwindcss`、`open-source`、`seo`、`generative-engine-optimization`、`web-app` | 已更新     |
| README 中文       | 5,404 B；18 个标题；无 FAQ；功能与安装说明偏薄                   | 约 12.4 KB；简介、功能、截图、安装、数据更新、结构、技术栈、6 条 FAQ、贡献、AI 可引用事实、引用格式                                                                                                                                                         | 已重写     |
| README 英文       | 4,680 B；缺少安装、FAQ、事实表                                   | 约 12.3 KB；与中文版结构对齐，补 Quick Start、FAQ、Project Facts、Citation                                                                                                                                                                                  | 已重写     |
| 许可证            | MIT，已存在                                                      | 保持 MIT，补 `CITATION.cff` 的 license / repository 字段                                                                                                                                                                                                    | 保持       |
| 贡献指南          | 2,110 B；环境、分支、门禁、PR 清单                               | 增加问题报告、数据/图片贡献、代码与文档规范、发布流程、许可约定                                                                                                                                                                                             | 已扩充     |
| 行为准则          | 缺失                                                             | 新增 `.github/CODE_OF_CONDUCT.md`（Contributor Covenant 2.1 适配版）                                                                                                                                                                                        | 已新增     |
| 安全策略          | 缺失                                                             | 新增 `.github/SECURITY.md`（支持版本、私密报告、响应流程、安全边界）                                                                                                                                                                                        | 已新增     |
| 代码所有者        | 缺失                                                             | 新增 `.github/CODEOWNERS`，默认由 `@sutchan` 审查，可按目录追加细分规则                                                                                                                                                                                     | 已新增     |
| 支持说明          | 缺失                                                             | 新增 `.github/SUPPORT.md`，说明使用帮助、Issue、私密安全报告与响应预期                                                                                                                                                                                      | 已新增     |
| 依赖更新          | 缺失                                                             | 新增 `.github/dependabot.yml`，npm 每周分组更新 minor/patch，GitHub Actions 每月检查                                                                                                                                                                        | 已新增     |
| 引用文件          | 缺失                                                             | 新增 `CITATION.cff`（作者、版本、摘要、关键词、仓库地址）                                                                                                                                                                                                   | 已新增     |
| Release 说明      | 仅 `v0.5.2`，正文只有一行 Full Changelog                         | 新增 `.github/release.yml` 分类规则与 `docs/release-template.md`；已发布 `v0.13.32` 结构化说明                                                                                                                                                              | 已发布     |
| Wiki              | `has_wiki: false`                                                | GraphQL `updateRepository` 返回 `hasWikiEnabled: true`，但 REST 仍返回 `false`，Wiki git 仓库尚未初始化；需网页创建 `Home` 后推送 `docs/wiki/`                                                                                                              | 待网页首启 |
| 社交预览          | 未配置                                                           | 新增 1280×640 `docs/assets/github-social-preview.png`；About 入口需在仓库设置页上传                                                                                                                                                                         | 已生成     |
| 站点 OG / Twitter | 仅文本，`twitter:card=summary`                                   | `public/og-image.png` + `openGraph.images` + `twitter:card=summary_large_image`                                                                                                                                                                             | 已更新     |
| AI 摘要           | 缺失                                                             | 新增 `public/llms.txt`，并在页面 `<head>` 以 `rel=alternate` 暴露                                                                                                                                                                                           | 已新增     |
| 页面元信息        | 站点已有 title/description/canonical/hreflang/sitemap/JSON-LD    | GitHub 页面由仓库名、About、README、Topics 和社交预览间接决定；站点侧继续由 Metadata API 承接                                                                                                                                                               | 保持并增强 |

> 注：上表“已更新”指仓库设置或本地文件已落地；“已生成”指资产已生成但社交预览图仍需在 GitHub 设置页上传（GitHub 未提供 REST/GraphQL 上传接口）。

## 3. 关键词与文案策略

### 3.1 关键词分层

- **品牌词**：RouterSpec、路由器规格大全、Sut。
- **核心品类词**：路由器参数、路由器规格、路由器对比、路由器数据库、硬件参数。
- **标准/场景词**：WiFi 7、WiFi 6、2.5G 网口、10G 网口、Mesh、Home Network。
- **技术词**：Next.js、TypeScript、Tailwind CSS、Vercel Blob、MIT、Open Source。
- **GEO 实体词**：230 routers、54 brands、16 core spec rows、30 spec fields、official vendor images。

关键词只出现在真实可验证的语境中；不堆砌、不承诺排名、不把“推荐/最强”作为事实断言。

### 3.2 README 结构（中文 / 英文对齐）

1. 社交预览 + 一句话定位 + 站点/文档/英文入口 + 徽章。
2. 简介：目标用户、数据规模、16 行规格、4 款对比。
3. 项目一览：数据、字段、图片、技术栈、许可。
4. 核心功能：查询、官网图、详情、对比、快速预览、评价、三语、设置、无障碍。
5. 线上截图与来源。
6. 快速开始：环境、克隆、安装、开发、构建门禁、数据更新、原型。
7. 项目结构与技术栈。
8. FAQ：数据来源、图片缺失、对比分享、API、商用、新增机型。
9. 贡献、行为准则、安全、Wiki。
10. 项目事实（AI 可引用）+ 推荐引用格式 + License。

### 3.3 GEO 可引用事实

README 末尾的“项目事实”与 `public/llms.txt` 使用一致口径：项目名称、定位、目标用户、数据规模、字段、能力、图片来源、技术栈、站点、源码、许可、维护者、引用格式。所有数字标注“截至 v0.13.32，以 `data/routers.json` 为准”，避免 AI 引用过期快照。

## 4. 仓库设置操作记录

### 4.1 已通过 GitHub API 完成

- `PATCH /repos/sutchan/RouterSpec`：更新 About 描述与 homepage。
- `PUT /repos/sutchan/RouterSpec/topics`：替换为 18 个 Topics。
- `POST /repos/sutchan/RouterSpec/releases`：创建 `v0.13.32` 正式 Release（标签 `519c430`）。
- `GraphQL updateRepository`：请求 `hasWikiEnabled: true`，GraphQL 返回 true；但 REST `has_wiki` 仍为 false，Wiki 仓库未初始化，实际生效仍需网页首启。

### 4.2 需要在 GitHub 网页设置页完成

GitHub 没有提供以下设置的公开写入接口，或 API 写入未生效，需仓库管理员在网页操作：

1. **Social preview**：`Settings → Social preview → Edit`，上传 `docs/assets/github-social-preview.png`（1280×640，453 KB）。
2. **Wiki 首启**：`Wiki → Create the first page`，标题填 `Home`，保存任意占位内容；随后执行 `git clone https://github.com/sutchan/RouterSpec.wiki.git` 并推送 `docs/wiki/` 内容。
3. **About 复核**：确认描述、主页、Topics、Wiki 开关、社交预览四项均已生效。
4. **Release 复核**：`v0.13.32` 已发布，正文来自 `docs/releases/v0.13.32.md`；后续版本继续按 `docs/release-template.md` 执行。

## 5. 可验证的验收方式

### 5.1 仓库元数据（API）

```bash
curl -s -H "Authorization: Bearer $GITHUB_TOKEN" \
  https://api.github.com/repos/sutchan/RouterSpec \
  | jq '{description, homepage, topics, has_wiki, private}'
```

通过标准：

- `homepage` 为 `https://router.appti.cn/`；
- `description` 含 `187 款`、`WiFi 7/6`、`对比`、`官网机型图`；
- `topics` 数量 ≥ 16，包含 `router-comparison`、`wifi7`、`nextjs`、`generative-engine-optimization`；
- `has_wiki` 目标为 `true`；当前 REST 仍为 `false`，以网页首启后的复验结果为准；
- `private` 保持 `true`。

### 5.2 页面与链接

- 打开 `https://github.com/sutchan/RouterSpec`：About 描述、主页、Topics 与社交预览显示正常。
- 打开 README：社交预览、线上截图、徽章、目录锚点、文档链接均无 404。
- 打开 `https://github.com/sutchan/RouterSpec/releases`：`v0.13.32` 说明包含摘要、亮点、修复、升级、验证清单。
- 打开 `https://github.com/sutchan/RouterSpec/wiki`：首启后确认 Home、侧边栏与至少 3 个内容页可访问；首启前 README 指向仓库内 `docs/wiki/Home.md`，不产生 404。
- 运行 `npm run lint:docs`、`npm run format:check`、`npm run typecheck`、`npm run build`。

### 5.3 站点 SEO/GEO

```bash
curl -s https://router.appti.cn/llms.txt | head -20
curl -s https://router.appti.cn/sitemap.xml | head -20
curl -s https://router.appti.cn/robots.txt
curl -s https://router.appti.cn/ | grep -E 'og:image|twitter:card|application/ld\+json'
```

通过标准：

- `/llms.txt` 返回 200，包含项目事实、主要页面、引用建议；
- `/sitemap.xml` 包含首页、列表、对比、使用说明、免责声明与机型详情；
- `/robots.txt` 允许抓取并声明 sitemap；
- 首页 HTML 含 `og:image`、`twitter:card=summary_large_image`、WebSite/Organization JSON-LD。

### 5.4 效果评估节奏

| 时间             | 评估内容                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| 发布当天         | API 元数据、README 链接、Release/Wiki、社交预览、站点 OG/llms.txt 全部复核                        |
| 第 7 天          | GitHub 站内搜索 `RouterSpec 路由器`、`路由器参数对比`、`WiFi 7 路由器`；记录命中位置与 snippet    |
| 第 28 天         | 对比 README 访问来源（GitHub Insights / Vercel Analytics UTM）、star/fork/issue 增量、链接点击    |
| 每月             | 用固定 prompt 测试 ChatGPT / Perplexity / Kimi / 豆包是否能准确说出项目定位、数据规模、站点与许可 |
| 转公开后第 28 天 | Google `site:github.com/sutchan/RouterSpec`、Bing 收录量、品牌词排名、AI 引用次数                 |

**基线（2026-12-07）**：1 star、0 fork、0 open issue、仓库 1,678 KB、`has_wiki: false`、Release 1 个（`v0.5.2`）、Topics 5 个。后续以同一 API 快照对比。

### 5.5 效果评估的归因说明

GitHub 不提供仓库页面的搜索排名或来源分析；私有仓库也不进入公共索引。因此：

- **可控指标**：元数据完整度、README 结构完整度、链接有效率、Release/Wiki 完整度、社交预览尺寸与可读性。
- **间接指标**：GitHub 站内搜索命中、链接 unfurl 是否正确、Vercel Analytics 中来自 GitHub 的 referral / UTM 点击。
- **不可承诺指标**：Google/Bing 排名、AI 引擎引用次数、star 增长。这些只能在转公开后观察，且受域名权重、竞争页面和模型训练周期影响。

### 5.6 当前验收快照（2026-12-08）

| 项目         | 实测结果                                                                |
| ------------ | ----------------------------------------------------------------------- |
| 仓库 About   | 描述已更新；homepage `https://router.appti.cn/`；18 个 Topics           |
| 仓库可见性   | Private；1 star、0 fork、0 open issue、仓库 1,678 KB                    |
| Release      | 2 个；最新 `v0.13.32`，正文 2,233 字符，非 draft / 非 prerelease        |
| README       | 中文 12,379 B、英文 12,372 B；各 22 个二/三级标题、6 条 FAQ、40 个链接  |
| 社交预览     | `docs/assets/github-social-preview.png` 1280×640、453,084 B；待网页上传 |
| 站点 OG      | `public/og-image.png` 1280×640、453,084 B；与社交预览同源               |
| AI 摘要      | `public/llms.txt` 2,793 B；站点 `<head>` 已声明 `rel=alternate`         |
| 文档门禁     | `lint:docs` 158 条相对链接有效、46 个 Markdown 文件                     |
| Wiki         | REST `has_wiki: false`；`RouterSpec.wiki.git` 尚未创建，待网页首启      |
| 站点生产冒烟 | 首页 200；`/llms.txt` 200；`/sitemap.xml` 200、160 个 URL               |

## 6. 维护约定

- 每次新增机型或品牌，同步更新 README 的“项目事实”、`public/llms.txt`、`CITATION.cff` 的版本/日期，以及 Release Notes 的数据段落。
- 每次发布新版本，按 `docs/release-template.md` 写 Release；不要只留 Full Changelog。
- 每季度复核 Topics：删除不再相关的词，补充新标准（如 WiFi 8）与新能力。
- 社交预览图与站点 OG 图使用同一张 1280×640 资产；更新品牌视觉时同步替换 `docs/assets/github-social-preview.png` 与 `public/og-image.png`。
- 仓库保持 Private；如转 Public，先完成隐私、许可证、图片版权与安全策略复核，再重新建立收录基线。
