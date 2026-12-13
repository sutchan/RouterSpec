// Filename: scripts/seo-audit.mjs
// Version: v0.13.56
// 用法：node scripts/seo-audit.mjs <baseUrl> <outputJson>
// 抓取 sitemap 中的页面，输出标题、描述、canonical、H1、robots 与 JSON-LD 类型快照，
// 用于优化前后对比；只读请求，不会修改站点数据。单页失败会被隔离，不中断整轮审计。

import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { decodeEntities, extract } from './lib/seo-audit-extract.mjs';
import { buildReport, mapLimit } from './lib/seo-audit-report.mjs';

const base = (process.argv[2] ?? 'https://router.appti.cn').replace(/\/$/, '');
const output = resolve(process.argv[3] ?? '.tmp/seo-audit.json');
const CONCURRENCY = 5;
const TIMEOUT_MS = 20_000;

async function fetchText(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      headers: { 'user-agent': 'RouterSpecSEOAudit/1.0 (+https://router.appti.cn/)' },
      signal: controller.signal,
    });
    return { status: response.status, text: await response.text() };
  } finally {
    clearTimeout(timer);
  }
}

const sitemap = await fetchText(`${base}/sitemap.xml`);
const robots = await fetchText(`${base}/robots.txt`);
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  decodeEntities(match[1]),
);

const pages = await mapLimit(urls, CONCURRENCY, async (url) => {
  try {
    const response = await fetchText(url);
    return extract(response.text, url, response.status, base);
  } catch (error) {
    return {
      url,
      path: url.replace(base, '') || '/',
      status: 0,
      fetchError: error instanceof Error ? error.message : String(error),
    };
  }
});

const report = buildReport({
  base,
  sitemap,
  robots,
  urls,
  pages,
  generatedAt: new Date().toISOString(),
});

await writeFile(output, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(
  JSON.stringify(
    {
      output,
      pageCount: report.pageCount,
      sitemapUrlCount: report.sitemapUrlCount,
      fetchFailures: report.summary.fetchFailures.length,
      missingTitle: report.summary.missingTitle.length,
      missingDescription: report.summary.missingDescription.length,
      missingCanonical: report.summary.missingCanonical.length,
      missingH1: report.summary.missingH1.length,
      multipleH1: report.summary.multipleH1.length,
      canonicalMismatches: report.summary.canonicalMismatches.length,
      orphanPages: report.summary.orphanPages.length,
      duplicateTitles: report.summary.duplicateTitles.length,
      duplicateDescriptions: report.summary.duplicateDescriptions.length,
      jsonLdCoverage: report.summary.jsonLdCoverage,
      robotsBlocksNextAssets: report.summary.robotsBlocksNextAssets,
    },
    null,
    2,
  ),
);
