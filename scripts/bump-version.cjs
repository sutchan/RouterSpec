// Filename: scripts/bump-version.cjs
// Version: v0.13.15
// 将仓库内所有 v0.13.15 版本戳替换为 TARGET。
const fs = require('fs');
const path = require('path');

const TARGET = process.argv[2] || '0.13.15';
const OLD = '0.13.15';
const ROOT = path.resolve(__dirname, '..');

const EXTS = ['.ts', '.tsx', '.json', '.md', '.mjs', '.cjs', '.html'];
let count = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', '.next', 'public/images'].includes(entry.name)) continue;
      walk(full);
    } else if (EXTS.includes(path.extname(entry.name))) {
      let s = fs.readFileSync(full, 'utf8');
      if (s.includes(OLD)) {
        s = s.split(OLD).join(TARGET);
        fs.writeFileSync(full, s, 'utf8');
        count++;
      }
    }
  }
}
walk(ROOT);
console.log(`已将 ${count} 个文件中的 ${OLD} 替换为 ${TARGET}`);
