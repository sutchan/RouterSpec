# 仓库公开前审查（2026-12）

> 审查时间：2026-12-12 23:18 +08:00
> 审查范围：仓库结构、跟踪文件、Git 历史、密钥与隐私信息、依赖、CI、开源元数据与 GitHub 设置。
> 结论：**未发现可用的密钥或令牌，可以公开；当前 HEAD 已移除本机 IDE 配置，但历史提交中仍保留了旧版记忆文件。**

## 1. 检查结果

| 检查项        | 结论   | 证据与处理                                                                                                           |
| ------------- | ------ | -------------------------------------------------------------------------------------------------------------------- |
| 环境变量      | 通过   | `.env.local` 被 `.gitignore` 的 `.env*` 规则排除；`git log --all -- .env.local` 无记录                               |
| 密钥与令牌    | 通过   | 常见 GitHub / OpenAI / AWS / Slack / Google / 私钥特征扫描无命中；未跟踪文件中未发现真实密钥                         |
| 依赖安全      | 通过   | `npm audit --registry=https://registry.npmjs.org --audit-level=high`：0 vulnerabilities                              |
| 本机 IDE 配置 | 已处理 | `.codebuddy/` 与 `RouterSpec.code-workspace` 已从索引移除，本地文件保留；`.gitignore` 已覆盖                         |
| 内网信息      | 已处理 | `docs/AGENTS.md` 的固定代理地址改为通用说明；当前 HEAD 不再包含该地址                                                |
| 开源元数据    | 已补强 | `package.json` 补 description / license / repository / bugs / keywords；新增 Issue 与 PR 模板                        |
| 引用一致性    | 已修复 | README、README_EN、Wiki Home、`public/llms.txt` 的引用版本由 0.13.48 对齐到 0.13.55                                  |
| CI            | 通过   | `.github/workflows/ci.yml` 覆盖 npm audit、数据索引、i18n、文档链接、Prettier、ESLint、Stylelint、类型、覆盖率与构建 |

## 2. 已完成的仓库优化

- 把 `/.codebuddy/`、`/.workbuddy`、`*.code-workspace` 加入 `.gitignore`，并停止跟踪 `.codebuddy/` 与 `RouterSpec.code-workspace`；本地文件未删除。
- 新增 `.env.example`，只保留变量名与占位值，便于自部署者配置 Vercel Blob。
- 补充 `.github/ISSUE_TEMPLATE/`（Bug、功能建议、联系入口）与 `.github/pull_request_template.md`。
- 补充 `package.json` 的仓库、主页、缺陷跟踪、许可证、作者与关键词元数据。
- 修复公开文档中的过期版本引用，并在中英文 README 增加 CI 状态徽章。

## 3. 残余风险

1. **Git 历史仍包含旧版 `.codebuddy` 记忆与内网代理说明。** 当前 HEAD 已移除，但公开后仍可通过旧提交读取。若要求彻底清除，需要改写历史并强制推送；这会改变所有提交哈希，本轮未执行。
2. **历史提交会公开作者邮箱。** 如需隐藏，需要把历史提交作者/提交者邮箱改为 GitHub noreply 地址并重写历史；本轮未执行。
3. **GitHub 仓库设置需网页操作。** 社交预览图、Wiki 首启等没有稳定的公开写入接口；本轮通过网页完成可见性与社交预览设置。

## 4. 复验命令

```bash
npm ci
npm audit --registry=https://registry.npmjs.org --audit-level=high
npm run build:data
npm run check:i18n
npm run lint:docs
npm run format:check
npm run lint
npm run lint:css
npm run typecheck
npm run test:coverage
npm run build
```
