# SEO 与 GEO

本页记录 RouterSpec 在 GitHub 仓库页面与公开站点上的搜索/生成式引擎优化口径。完整方案、基线、验收命令与效果评估见仓库文档 [`docs/github-seo.md`](https://github.com/sutchan/RouterSpec/blob/main/docs/github-seo.md)。

## 仓库页面

- **名称**：`RouterSpec`，同时包含 Router + Spec，保持 URL 稳定，不做改名。
- **描述**：覆盖 RouterSpec、路由器参数、16 行规格对比、WiFi 7/6、官网机型图、Next.js/TypeScript、MIT 与在线站点。
- **主页**：`https://router.appti.cn/`，不再使用已失效的 `router.ewuse.com`。
- **Topics**：`router`、`wifi`、`wifi7`、`wifi6`、`network`、`networking`、`hardware`、`router-comparison`、`router-specs`、`tech-specs`、`home-network`、`nextjs`、`typescript`、`tailwindcss`、`open-source`、`seo`、`generative-engine-optimization`、`web-app`。
- **社交预览**：1280×640，位于 `docs/assets/github-social-preview.png`，需在 `Settings → Social preview` 上传。

## README 结构

1. 社交预览 + 一句话定位 + 在线站点/文档/英文入口。
2. 简介与项目一览。
3. 核心功能、线上截图。
4. 环境要求、本地运行、构建门禁、数据更新、原型。
5. 项目结构、技术栈。
6. 六条 FAQ。
7. 贡献、行为准则、安全、Wiki。
8. 项目事实（AI 可引用）与引用格式。

## 站点侧

- `app/layout.tsx`：title、description、canonical、hreflang、Open Graph、Twitter Card、WebSite/Organization JSON-LD。
- `app/sitemap.ts`：首页、列表、对比、使用说明、免责声明与全部机型详情。
- `app/robots.ts`：允许抓取并声明 sitemap。
- `public/llms.txt`：AI 摘要、主要页面、核心事实与引用建议。
- `public/og-image.png`：站点社交卡片，与 GitHub 预览图同源。

## 私有仓库的边界

仓库当前为 Private，GitHub 会对私有页面返回 `noindex`，公共搜索引擎和外部 AI 引擎无法直接收录仓库正文。本次优化的收益主要是 GitHub 站内搜索、分享卡片和未来转公开的准备；不建议仅为 SEO 转 Public。

## 验收

```bash
curl -s -H "Authorization: Bearer $GITHUB_TOKEN" \
  https://api.github.com/repos/sutchan/RouterSpec \
  | jq '{description, homepage, topics, has_wiki, private}'

curl -s https://router.appti.cn/llms.txt | head -20
curl -s https://router.appti.cn/sitemap.xml | head -20
curl -s https://router.appti.cn/robots.txt
```

通过标准：主页指向生产站点；描述覆盖核心检索意图；Topics ≥ 16；Wiki 已开启；`private` 保持 `true`；站点 `llms.txt`、sitemap、robots 与 OG 图均可访问。
