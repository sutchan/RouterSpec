// Filename: scripts/seo-audit.mjs
// Version: v0.13.49
// 用法：node scripts/seo-audit.mjs <baseUrl> <outputJson>
// 抓取 sitemap 中的页面，输出标题、描述、canonical、H1、robots 与 JSON-LD 类型快照，
// 用于优化前后对比；只读请求，不会修改站点数据。

import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const base = (process.argv[2] ?? 'https://router.appti.cn').replace(/\/$/, '');
const output = resolve(process.argv[3] ?? '.tmp/seo-audit.json');
const CONCURRENCY = 5;
const TIMEOUT_MS = 20_000;

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function textContent(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function attrs(tag) {
  const result = {};
  for (const match of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*"([^"]*)"/g)) {
    result[match[1].toLowerCase()] = decodeEntities(match[2]);
  }
  return result;
}

function jsonLdTypes(html) {
  const types = new Set();
  for (const match of html.matchAll(
    /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    try {
      const data = JSON.parse(match[1]);
      const visit = (node) => {
        if (Array.isArray(node)) return node.forEach(visit);
        if (!node || typeof node !== 'object') return;
        const type = node['@type'];
        if (typeof type === 'string') types.add(type);
        if (Array.isArray(type)) type.forEach((item) => types.add(item));
        if (Array.isArray(node['@graph'])) node['@graph'].forEach(visit);
        if (node.mainEntity) visit(node.mainEntity);
        if (node.itemListElement) visit(node.itemListElement);
        if (node.item) visit(node.item);
      };
      visit(data);
    } catch {
      types.add('INVALID_JSON_LD');
    }
  }
  return [...types].sort();
}

function extract(html, url, status) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
  const description =
    [...html.matchAll(/<meta\b[^>]*>/gi)]
      .map((match) => attrs(match[0]))
      .find((item) => item.name === 'description')?.content ?? '';
  const robots =
    [...html.matchAll(/<meta\b[^>]*>/gi)]
      .map((match) => attrs(match[0]))
      .find((item) => item.name === 'robots')?.content ?? '';
  const canonical =
    [...html.matchAll(/<link\b[^>]*>/gi)]
      .map((match) => attrs(match[0]))
      .find((item) => item.rel === 'canonical')?.href ?? '';
  const og = {};
  for (const match of html.matchAll(/<meta\b[^>]*>/gi)) {
    const item = attrs(match[0]);
    if (item.property?.startsWith('og:')) og[item.property] = item.content;
  }
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) =>
    textContent(match[1]),
  );
  const internalLinks = new Set(
    [...html.matchAll(/<a\b[^>]*href="([^"]+)"/gi)]
      .map((match) => decodeEntities(match[1]))
      .filter((href) => href.startsWith('/') && !href.startsWith('//'))
      .map((href) => href.split('#')[0].split('?')[0]),
  );
  const headings = Object.fromEntries(
    ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((level) => [
      level,
      (html.match(new RegExp(`<${level}\\b`, 'gi')) ?? []).length,
    ]),
  );
  return {
    url,
    path: url.replace(base, '') || '/',
    status,
    title: decodeEntities(title).trim(),
    description: decodeEntities(description).trim(),
    robots,
    canonical,
    canonicalPath: canonical ? canonical.replace(base, '').split('?')[0] || '/' : '',
    ogTitle: og['og:title'] ?? '',
    ogDescription: og['og:description'] ?? '',
    ogImage: og['og:image'] ?? '',
    h1,
    headings,
    internalLinks: [...internalLinks].sort(),
    jsonLd: jsonLdTypes(html),
    htmlLang: html.match(/<html[^>]+lang="([^"]+)"/i)?.[1] ?? '',
    htmlBytes: Buffer.byteLength(html, 'utf8'),
  };
}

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

async function mapLimit(items, limit, worker) {
  const results = [];
  let index = 0;
  async function run() {
    while (index < items.length) {
      const current = items[index++];
      results.push(await worker(current));
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

function duplicates(pages, key) {
  const groups = new Map();
  for (const page of pages) {
    const value = page[key];
    if (!value) continue;
    groups.set(value, [...(groups.get(value) ?? []), page.path]);
  }
  return [...groups.entries()]
    .filter(([, paths]) => paths.length > 1)
    .map(([value, paths]) => ({ value, paths }));
}

const sitemap = await fetchText(`${base}/sitemap.xml`);
const robots = await fetchText(`${base}/robots.txt`);
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  decodeEntities(match[1]),
);
const pages = await mapLimit(urls, CONCURRENCY, async (url) => {
  const response = await fetchText(url);
  return extract(response.text, url, response.status);
});

const inbound = new Map();
for (const page of pages) {
  for (const href of page.internalLinks) {
    inbound.set(href, (inbound.get(href) ?? 0) + 1);
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  base,
  sitemapStatus: sitemap.status,
  sitemapUrlCount: urls.length,
  robotsStatus: robots.status,
  robots: robots.text.trim(),
  pageCount: pages.length,
  summary: {
    missingTitle: pages.filter((page) => !page.title).map((page) => page.path),
    missingDescription: pages.filter((page) => !page.description).map((page) => page.path),
    missingCanonical: pages.filter((page) => !page.canonical).map((page) => page.path),
    missingH1: pages.filter((page) => page.h1.length === 0).map((page) => page.path),
    multipleH1: pages.filter((page) => page.h1.length > 1).map((page) => page.path),
    noindex: pages.filter((page) => page.robots.includes('noindex')).map((page) => page.path),
    canonicalMismatches: pages
      .filter((page) => page.canonicalPath && page.canonicalPath !== page.path)
      .map((page) => ({ path: page.path, canonical: page.canonicalPath })),
    orphanPages: pages
      .filter((page) => page.path !== '/' && (inbound.get(page.path) ?? 0) === 0)
      .map((page) => page.path),
    jsonLdCoverage: pages.filter((page) => page.jsonLd.length > 0).length,
    duplicateTitles: duplicates(pages, 'title'),
    duplicateDescriptions: duplicates(pages, 'description'),
    robotsBlocksNextAssets: /Disallow:\s*\/_next/i.test(robots.text),
  },
  pages,
};

await writeFile(output, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(
  JSON.stringify(
    {
      output,
      pageCount: report.pageCount,
      sitemapUrlCount: report.sitemapUrlCount,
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
