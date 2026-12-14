#!/usr/bin/env node
// Filename: scripts/check-doc-links.mjs
// Version: v0.13.25

// 校验 Markdown 相对链接目标是否存在，防止文档重组后留下失效引用。
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scanDirs = ['docs'];
const rootFiles = [
  'README.md',
  'README_EN.md',
  '.github/CONTRIBUTING.md',
  '.github/CODE_OF_CONDUCT.md',
  '.github/SECURITY.md',
  '.github/SUPPORT.md',
];

function collectMarkdownFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) return collectMarkdownFiles(full);
    return entry.name.endsWith('.md') ? [full] : [];
  });
}

const files = [
  ...scanDirs.flatMap((dir) => collectMarkdownFiles(resolve(root, dir))),
  ...rootFiles.map((file) => resolve(root, file)).filter((file) => existsSync(file)),
];

const broken = [];
let total = 0;

for (const file of files) {
  const content = readFileSync(file, 'utf8');
  const relativeFile = file
    .slice(root.length + 1)
    .split(sep)
    .join('/');
  for (const match of content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const rawTarget = match[1].trim().replace(/^<|>$/g, '');
    if (!rawTarget || /^(https?:|mailto:|#|data:)/i.test(rawTarget)) continue;
    const withoutFragment = rawTarget.split('#')[0];
    if (!withoutFragment) continue;
    total += 1;
    const decoded = decodeURIComponent(withoutFragment);
    const target = decoded.startsWith('/')
      ? resolve(root, `.${decoded}`)
      : resolve(dirname(file), decoded);
    if (!existsSync(target)) broken.push(`${relativeFile} -> ${rawTarget}`);
  }
}

if (broken.length > 0) {
  console.error(`文档链接校验失败：${broken.length}/${total} 条失效`);
  broken.forEach((item) => console.error(`  - ${item}`));
  process.exit(1);
}

console.log(`文档链接校验通过：${total} 条相对链接均有效（${files.length} 个 Markdown 文件）`);
