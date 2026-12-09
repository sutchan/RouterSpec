import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const path = resolve(root, 'docs/README.md');
let text = readFileSync(path, 'utf8');
const replaceOnce = (from, to, label) => {
  if (!text.includes(from)) throw new Error(`missing ${label}`);
  text = text.replace(from, to);
};

replaceOnce('文档集版本：`1.15`', '文档集版本：`1.16`', 'doc set version');
replaceOnce('最后同步：`2026-12-09`', '最后同步：`2026-12-10`', 'sync date');
replaceOnce(
  '| 1.15       | 2026-12-09 | 同步 v0.13.43：新增 16 张真实机型图，覆盖 139/166（83.7%）；补 Netgear、Linksys、小米/红米、荣耀与锐捷缺图机型                |',
  '| 1.15       | 2026-12-09 | 同步 v0.13.42：新增 16 张真实机型图，覆盖 139/166（83.7%）；补 Netgear、Linksys、小米/红米、荣耀与锐捷缺图机型                |\n| 1.16       | 2026-12-10 | 同步 v0.13.43：全量参数审计至 187 款，修正 14 条、删除 8 条、新增 29 条；清理 3 个孤儿映射后有效 136/187（72.7%） |',
  'changelog 1.15',
);
writeFileSync(path, text, 'utf8');
console.log('docs/README.md 版本与审计记录已校准');
