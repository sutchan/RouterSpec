# 2026-08 会话归档（压缩版）

> 来源：原 `2026-08-09.md`（391 行）与 `2026-08-10.md`（81 行）于 2026-11-22 压缩合并。
> **时效标注：低** — 本归档记录的中间结论多数已被后续会话推翻或由 CHANGELOG 正式记录，仅作历史查阅；
> 持久有效的教训已上提至 `MEMORY.md`。逐版本功能变更以 `CHANGELOG.md` 为权威。

## 仍有效的经验教训（已上提 MEMORY.md 者不重复）

1. **路径别名陷阱**：`@/*` 映射到仓库根，`@/components/*` 等已显式映射到 `app/` 子目录；但自造二级路径（如历史 `@/compare/*`）会解析到根目录不存在位置——同目录引用一律用相对 `./`。〔状态：仍然有效〕
2. **版本 bump 工具演进**：`bump-version.cjs`（硬编码 TARGET，已删除）→ `scripts/update-version.js`（参数化，现行）。bump 只做机械替换，CHANGELOG 小节正文与 README 版本段描述需手工改写；多次连续 bump 会顶替 CHANGELOG 旧小节标题造成历史串味。〔状态：工具现行，教训仍有效〕
3. **JSON 数据批量修改**：禁用 PowerShell `ConvertTo-Json | Set-Content`（破坏缩进）；统一用 node 脚本 `JSON.stringify(d,null,2)` 2 空格格式；含 BOM 文件内联 node 会报错，须脚本文件读。〔状态：仍然有效〕
4. **版本号权威链**：早期 README 徽章/文件头/APP_VERSION 曾大面积不一致（v0.7.1~v0.13.x 混杂），由 update-version.js 统一收口。〔状态：已根治〕

## 已完结工作线（细节见 CHANGELOG 对应版本小节）

| 工作线 | 结论 | 时效 |
| --- | --- | --- |
| 数据规模演进 | 103→96（去重 7 个重复 id）→133→151→155 款 / 15 品牌；补 `brand_zh`/`name`；v0.13.11 补全 image/description/product_url/status；v0.13.16 结构化数值字段（ram_mb/port_specs/dimensions_mm/weight_g 100% 覆盖） | 已完结，以仓库为准 |
| 原型体系 | prototypes.html（动态 fetch 全量数据 + 离线 FALLBACK + loading/empty/error 三态）、compare/router-detail/wireframes；三件套规范含边界态章节；`prototype.html` 单文件版已删除 | 已完结 |
| 品牌 SVG 主图 | 15 品牌离线 SVG 落地 `public/images/routers/*.svg`，替代外部 Unsplash 依赖；AI 生成真实机型图任务因 image_gen 持续 429 **受阻搁置**（清单 `scripts/_img_jobs.json` 已于 2026-11-13 清理，重启需用户发起并重建清单） | 受阻任务，挂起 |
| 版本历史修复 | CHANGELOG 曾缺 v0.13.12/13/15/18 小节，均已补齐；现 10→24 连续无跳号 | 已完结 |
| 设置面板 | v0.13.19 扩展 4 项 + v0.13.20 收编外观/语言（删除 theme-switcher/language-switcher），现 7 项 | 已完结 |
| 容器语义化 id | v0.13.21/22 全面补齐并确立硬性规范（已上提 MEMORY.md） | 已完结 |
| 分支判定 | dev（v0.7.1）与 trae/solo-agent 均判废弃不合并（已上提 MEMORY.md） | 已完结 |

## 已失效/被推翻的中间结论（不再引用）

- 「HEAD 实为 v0.13.2 / v0.13.4 未落地」「v0.13.13 美化未入库」等版本猜测——均为当时缓存误判，后续已逐一对齐。
- 「openspec 需补分享/SEO 规范」——经核对当时已存在（现迁移至 docs/specs/seo/）。
- 「数据 103/15 硬编码」「hero.badge 无插值」——v0.13.4/05 已改动态计算。
- 早期「环境跳过 build/tsc 未实测」风险——2026-11-09 起生产构建与全量门禁已本机跑通。
