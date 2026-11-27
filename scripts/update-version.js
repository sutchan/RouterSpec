#!/usr/bin/env node
// update-version.js
// 统一升级 RouterSpec 项目最小版本号（patch 级），覆盖所有版本出现位置。
//
// 用法:
//   node scripts/update-version.js <new-version> [repo-root]
//   new-version: 形如 0.13.7 (不带 v 前缀)
//   repo-root:   可选，默认 process.cwd()
//
// 覆盖位置:
//   1. app 源码文件头部 `// Version: vX.Y.Z` 注释
//   2. package.json 的 version 字段
//   3. app/lib/constants.ts 的 APP_VERSION
//   4. README.md / README_EN.md 版本徽章与版本段
//   5. docs/project.md 版本字段与设计规范清单版本戳（原 openspec/ 已迁移至 docs/）
//   6. prototype/ 三件套与 README 的版本戳
//   7. CHANGELOG.md 顶部最新小节版本号 (仅同步徽章/段，不新增小节)
//
// 注意: 非注释中展示的 UI 文案版本 (如页面页脚文本) 与历史版本记录/历史审查报告不在此脚本覆盖，需手动同步。

const fs = require('fs');
const path = require('path');

const NEW = process.argv[2];
const ROOT = process.argv[3] || process.cwd();

if (!NEW || !/^\d+\.\d+\.\d+$/.test(NEW)) {
  console.error('用法: node scripts/update-version.js <new-version> [repo-root]');
  console.error('  new-version 形如 0.13.7');
  process.exit(1);
}

const changed = [];

function replaceInFile(relPath, replacer) {
  const abs = path.join(ROOT, relPath);
  if (!fs.existsSync(abs)) return;
  const before = fs.readFileSync(abs, 'utf8');
  const after = replacer(before);
  if (after !== before) {
    fs.writeFileSync(abs, after);
    changed.push(relPath);
  }
}

// 1. app 源码文件头 Version 注释
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      const before = fs.readFileSync(full, 'utf8');
      const after = before.replace(/^(\/\/ Version: v)\d+\.\d+\.\d+$/m, `$1${NEW}`);
      if (after !== before) {
        fs.writeFileSync(full, after);
        changed.push(path.relative(ROOT, full));
      }
    }
  }
}
const appDir = path.join(ROOT, 'app');
if (fs.existsSync(appDir)) walk(appDir);

// 2. package.json
replaceInFile('package.json', (c) =>
  c.replace(/"version":\s*"\d+\.\d+\.\d+"/, `"version": "${NEW}"`),
);

// 3. constants.ts APP_VERSION
replaceInFile('app/lib/constants.ts', (c) =>
  c
    .replace(/^(\/\/ Version: v)\d+\.\d+\.\d+$/m, `$1${NEW}`)
    .replace(/APP_VERSION = '\d+\.\d+\.\d+'/, `APP_VERSION = '${NEW}'`),
);

// 4. README 徽章 + 版本段
for (const f of ['README.md', 'README_EN.md']) {
  replaceInFile(f, (c) =>
    c
      .replace(/version-v\d+\.\d+\.\d+/g, `version-v${NEW}`)
      .replace(/当前版本 \*\*v\d+\.\d+\.\d+\*\*/g, `当前版本 **v${NEW}**`),
  );
}

// 5. docs/project.md（原 openspec/project.md，目录已迁移）
// 表格单元格允许任意空白宽度（prettier 可能对齐加宽列），避免正则静默失配
replaceInFile('docs/project.md', (c) =>
  c
    // 兼容两种版本字段形态：`**版本**: vX.Y.Z`（段落式）与 `| 版本 | vX.Y.Z |`（概述表格行）
    .replace(/\*\*版本\*\*:\s*v\d+\.\d+\.\d+/, `**版本**: v${NEW}`)
    .replace(/(\|\s*版本\s*\|\s*)v\d+\.\d+\.\d+/, `$1v${NEW}`)
    .replace(/(\|\s*设计系统规范\s*\|\s*`prototype\/design-system.md`\s*\|\s*)v\d+\.\d+\.\d+/, `$1v${NEW}`)
    .replace(
      /(\|\s*组件库规范\s*\|\s*`prototype\/component-library.md`\s*\|\s*)v\d+\.\d+\.\d+/,
      `$1v${NEW}`,
    )
    .replace(
      /(\|\s*交互标准\s*\|\s*`prototype\/interaction-standards.md`\s*\|\s*)v\d+\.\d+\.\d+/,
      `$1v${NEW}`,
    )
    .replace(/(\|\s*高保真原型（主）\s*\|\s*`prototype\/prototypes.html`\s*\|\s*)v\d+\.\d+\.\d+/, `$1v${NEW}`)
    .replace(/(\|\s*详情页原型\s*\|\s*`prototype\/router-detail.html`\s*\|\s*)v\d+\.\d+\.\d+/, `$1v${NEW}`)
    .replace(/(\|\s*对比页原型\s*\|\s*`prototype\/compare.html`\s*\|\s*)v\d+\.\d+\.\d+/, `$1v${NEW}`)
    .replace(
      /(\|\s*组件库规范预览\s*\|\s*`prototype\/wireframes.html`\s*\|\s*)v\d+\.\d+\.\d+/,
      `$1v${NEW}`,
    ),
);

// 6. prototype 三件套 + README 版本戳
for (const f of [
  'prototype/design-system.md',
  'prototype/component-library.md',
  'prototype/interaction-standards.md',
]) {
  replaceInFile(f, (c) => c.replace(/> 版本: v\d+\.\d+\.\d+/, `> 版本: v${NEW}`));
}
replaceInFile('prototype/README.md', (c) =>
  c.replace(/> 原型版本: v\d+\.\d+\.\d+/, `> 原型版本: v${NEW}`),
);

// 7. CHANGELOG 顶部最新小节标题版本号 (仅替换首个 ## [vX.Y.Z])
replaceInFile('CHANGELOG.md', (c) => c.replace(/^## \[v\d+\.\d+\.\d+\]/m, `## [v${NEW}]`));

// 8. prototype HTML 版本戳 (标题 / 页脚 / ver chip / design-system 引用)
for (const f of [
  'prototype/prototypes.html',
  'prototype/compare.html',
  'prototype/router-detail.html',
  'prototype/wireframes.html',
]) {
  replaceInFile(
    f,
    (c) =>
      c
        .replace(/(\(v)\d+\.\d+\.\d+(\))/, `$1${NEW}$2`) // 标题 (v0.13.x)
        .replace(/(Prototypes v)\d+\.\d+\.\d+/g, `$1${NEW}`) // 主原型标题 (无括号)
        .replace(/(对比页原型 v)\d+\.\d+\.\d+/g, `$1${NEW}`) // 对比页标题
        .replace(/(详情页原型 v)\d+\.\d+\.\d+/g, `$1${NEW}`) // 详情页标题
        .replace(/(高保真原型 v)\d+\.\d+\.\d+/g, `$1${NEW}`) // 页脚
        .replace(/(原型 v)\d+\.\d+\.\d+/g, `$1${NEW}`) // 页脚 (对比/详情页)
        .replace(/(Wireframes v)\d+\.\d+\.\d+/g, `$1${NEW}`) // wireframes 标题/页脚
        .replace(/(version v)\d+\.\d+\.\d+/g, `$1${NEW}`) // chip
        .replace(/(基于设计系统 v)\d+\.\d+\.\d+/g, `$1${NEW}`) // 正文引用
        .replace(/(class="ver">v)\d+\.\d+\.\d+/g, `$1${NEW}`), // ver span
  );
}

console.log('已将以下文件同步至 v' + NEW + ':');
changed.forEach((p) => console.log('  - ' + p));
if (changed.length === 0) console.log('  (无变更)');
