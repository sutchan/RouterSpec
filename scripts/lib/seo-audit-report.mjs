// Filename: scripts/lib/seo-audit-report.mjs
// Version: v0.13.56

export async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let index = 0;
  async function run() {
    while (index < items.length) {
      const current = index++;
      results[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, run));
  return results;
}

export function duplicates(pages, key) {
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

export function buildReport({ base, sitemap, robots, urls, pages, generatedAt }) {
  const fetched = pages.filter((page) => !page.fetchError);
  const inbound = new Map();
  for (const page of fetched) {
    for (const href of page.internalLinks) {
      inbound.set(href, (inbound.get(href) ?? 0) + 1);
    }
  }

  return {
    generatedAt,
    base,
    sitemapStatus: sitemap.status,
    sitemapUrlCount: urls.length,
    robotsStatus: robots.status,
    robots: robots.text.trim(),
    pageCount: fetched.length,
    summary: {
      fetchFailures: pages
        .filter((page) => page.fetchError)
        .map((page) => ({ path: page.path, error: page.fetchError })),
      missingTitle: fetched.filter((page) => !page.title).map((page) => page.path),
      missingDescription: fetched.filter((page) => !page.description).map((page) => page.path),
      missingCanonical: fetched.filter((page) => !page.canonical).map((page) => page.path),
      missingH1: fetched.filter((page) => page.h1.length === 0).map((page) => page.path),
      multipleH1: fetched.filter((page) => page.h1.length > 1).map((page) => page.path),
      noindex: fetched.filter((page) => page.robots.includes('noindex')).map((page) => page.path),
      canonicalMismatches: fetched
        .filter((page) => page.canonicalPath && page.canonicalPath !== page.path)
        .map((page) => ({ path: page.path, canonical: page.canonicalPath })),
      orphanPages: fetched
        .filter((page) => page.path !== '/' && (inbound.get(page.path) ?? 0) === 0)
        .map((page) => page.path),
      jsonLdCoverage: fetched.filter((page) => page.jsonLd.length > 0).length,
      duplicateTitles: duplicates(fetched, 'title'),
      duplicateDescriptions: duplicates(fetched, 'description'),
      robotsBlocksNextAssets: /Disallow:\s*\/_next/i.test(robots.text),
    },
    pages,
  };
}
