// 一次性批量将项目版本号统一为 v0.13.0
const fs = require('fs');
const path = require('path');

const ROOT = process.argv[2] || process.cwd();
const TARGET = '0.13.11';

// 1. 更新所有 app 源码文件头部的 // Version: vX.Y.Z 注释
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) {
      const content = fs.readFileSync(full, 'utf8');
      const updated = content.replace(/^(\/\/ Version: v)\d+\.\d+\.\d+$/m, `$1${TARGET}`);
      if (updated !== content) {
        fs.writeFileSync(full, updated);
        console.log('header ->', path.relative(ROOT, full));
      }
    }
  }
}

const appDir = path.join(ROOT, 'app');
if (fs.existsSync(appDir)) walk(appDir);

// 2. package.json
const pkgPath = path.join(ROOT, 'package.json');
if (fs.existsSync(pkgPath)) {
  const c = fs.readFileSync(pkgPath, 'utf8');
  const u = c.replace(/"version":\s*"\d+\.\d+\.\d+"/, `"version": "${TARGET}"`);
  if (u !== c) { fs.writeFileSync(pkgPath, u); console.log('package.json version'); }
}

// 3. constants.ts APP_VERSION
const constPath = path.join(ROOT, 'app', 'lib', 'constants.ts');
if (fs.existsSync(constPath)) {
  const c = fs.readFileSync(constPath, 'utf8');
  const u = c.replace(/APP_VERSION = '\d+\.\d+\.\d+'/, `APP_VERSION = '${TARGET}'`);
  if (u !== c) { fs.writeFileSync(constPath, u); console.log('constants APP_VERSION'); }
}

// 4. README 徽章
const readmePath = path.join(ROOT, 'README.md');
if (fs.existsSync(readmePath)) {
  const c = fs.readFileSync(readmePath, 'utf8');
  const u = c.replace(/version-v\d+\.\d+\.\d+/g, `version-v${TARGET}`);
  if (u !== c) { fs.writeFileSync(readmePath, u); console.log('README badge'); }
}

console.log('Done. Target version:', TARGET);
