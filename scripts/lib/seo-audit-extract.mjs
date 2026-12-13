// Filename: scripts/lib/seo-audit-extract.mjs
// Version: v0.13.56

export function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

export function textContent(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

export function attrs(tag) {
  const result = {};
  for (const match of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*"([^"]*)"/g)) {
    result[match[1].toLowerCase()] = decodeEntities(match[2]);
  }
  return result;
}

export function jsonLdTypes(html) {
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

export function extract(html, url, status, base) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => attrs(match[0]));
  const description = metaTags.find((item) => item.name === 'description')?.content ?? '';
  const robots = metaTags.find((item) => item.name === 'robots')?.content ?? '';
  const canonical =
    [...html.matchAll(/<link\b[^>]*>/gi)]
      .map((match) => attrs(match[0]))
      .find((item) => item.rel === 'canonical')?.href ?? '';
  const og = {};
  for (const item of metaTags) {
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
