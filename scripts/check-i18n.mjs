// Filename: scripts/check-i18n.mjs
// Version: v0.13.24

// 校验三语词条键集合一致、繁中台湾用语与 {count} 占位符
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const langs = ['zh', 'zh-Hant', 'en'];
const bannedSimplified = ['设置', '数据', '默认', '对比', '语言', '页面', '文件', '复制', '搜索'];

function readLanguage(lang) {
  return ['part-a.ts', 'part-b.ts']
    .map((part) => readFileSync(resolve(root, `app/lib/i18n/${lang}/${part}`), 'utf8'))
    .join('\n');
}

function collectKeys(source) {
  const keys = [];
  const stack = [];
  for (const line of source.split(/\r?\n/)) {
    const object = line.match(/^\s*([A-Za-z][A-Za-z0-9]*):\s*\{/);
    // 值允许折行（prettier 会把超长词条值折到下一行），键后无同行引号也视为词条
    const leaf = line.match(/^\s*([A-Za-z][A-Za-z0-9]*):\s*(?:'|$)/);
    if (object) {
      stack.push(object[1]);
      continue;
    }
    if (leaf) keys.push([...stack, leaf[1]].join('.'));
    if (/^\s*\},?\s*$/.test(line) && stack.length > 0) stack.pop();
  }
  return keys.sort();
}

// 只校验词条字面量，避免注释中的简体字造成误报
function literals(source) {
  return [...source.matchAll(/'([^']*)'/g)].map((match) => match[1]).join('\n');
}

const errors = [];
const collected = Object.fromEntries(langs.map((lang) => [lang, collectKeys(readLanguage(lang))]));
const base = new Set(collected.zh);

for (const lang of langs) {
  const keys = new Set(collected[lang]);
  for (const key of base) {
    if (!keys.has(key)) errors.push(`${lang} 缺少词条 ${key}`);
  }
  for (const key of keys) {
    if (!base.has(key)) errors.push(`${lang} 存在多余词条 ${key}`);
  }

  const text = literals(readLanguage(lang));
  if (!text.includes('{count}')) errors.push(`${lang} 缺少 {count} 占位符`);
  if (lang === 'zh-Hant') {
    for (const word of bannedSimplified) {
      if (text.includes(word)) errors.push(`zh-Hant 残留简体用语：${word}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`i18n 校验失败（${errors.length} 项）：\n${errors.join('\n')}`);
  process.exit(1);
}
console.log(`i18n 校验通过：${langs.join(' / ')} 各 ${base.size} 个词条，键集合一致`);
