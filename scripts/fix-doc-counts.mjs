// 一次性校准数据审计后的文档计数，避免旧口径继续被引用。
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const write = (path, content) => writeFileSync(resolve(root, path), content, 'utf8');
const replaceOnce = (text, from, to, label) => {
  if (!text.includes(from)) throw new Error(`missing ${label}: ${from}`);
  return text.replace(from, to);
};

let readme = read('README.md');
readme = replaceOnce(
  readme,
  '其中 WiFi 7 机型 58 款、WiFi 6 机型 75 款',
  '其中 WiFi 7 机型 55 款、WiFi 6 机型 92 款',
  'README wifi counts',
);
write('README.md', readme);

let overview = read('docs/01-overview.md');
overview = overview.replace('> 文档版本：`1.9`', '> 文档版本：`2.0`').replace('最后同步：`2026-12-09`', '最后同步：`2026-12-10`');
overview = replaceOnce(
  overview,
  '| 1.9      | 2026-12-09 | 同步 v0.13.43：真实机型图覆盖扩至 139/166（83.7%），补 Netgear、Linksys、小米/红米、荣耀与锐捷  |',
  '| 1.9      | 2026-12-09 | 同步 v0.13.42：真实机型图覆盖扩至 139/166（83.7%），补 Netgear、Linksys、小米/红米、荣耀与锐捷  |\n| 2.0      | 2026-12-10 | 同步 v0.13.43：全量参数审计 187 款；修正 14 条、删除 8 条、新增 29 条；清理 3 个孤儿映射后有效 136/187（72.7%） |',
  'overview changelog',
);
write('docs/01-overview.md', overview);

let modules = read('docs/03-modules.md');
modules = modules.replace('> 文档版本：`2.0`', '> 文档版本：`2.1`').replace('最后同步：`2026-12-09`', '最后同步：`2026-12-10`');
modules = replaceOnce(
  modules,
  '| 2.0      | 2026-12-09 | 同步 v0.13.43：机型图映射扩至 139 个 key，新增 Netgear、Linksys、小米/红米、荣耀与锐捷 |',
  '| 2.0      | 2026-12-09 | 同步 v0.13.42：机型图映射扩至 139 个 key，新增 Netgear、Linksys、小米/红米、荣耀与锐捷 |\n| 2.1      | 2026-12-10 | 同步 v0.13.43：数据审计至 187 款，清理 3 个孤儿映射，有效映射 136 个 key（136/187） |',
  'modules changelog',
);
write('docs/03-modules.md', modules);

let tasks = read('docs/tasks.md');
tasks = tasks.replace('\n\n| 2026-12-10 00:45:00 +08:00 |', '\n| 2026-12-10 00:45:00 +08:00 |');
tasks = replaceOnce(tasks, '139/166 型号命中（83.7%）', '136/187 型号命中（72.7%）', 'tasks IMG-01 count');
write('docs/tasks.md', tasks);

let guide = read('docs/05-user-guide.md');
guide = guide.replace('> 文档版本：`1.9`', '> 文档版本：`2.0`').replace('最后同步：`2026-12-09`', '最后同步：`2026-12-10`');
guide = replaceOnce(
  guide,
  '| 1.9      | 2026-12-09 | 同步 v0.13.43：新增 Netgear、Linksys、小米/红米、荣耀与锐捷共 16 款机型真实图                          |',
  '| 1.9      | 2026-12-09 | 同步 v0.13.42：新增 Netgear、Linksys、小米/红米、荣耀与锐捷共 16 款机型真实图                          |\n| 2.0      | 2026-12-10 | 同步 v0.13.43：全量参数审计至 187 款；136/187 有机型图，新增 29 款暂无核实白底图，统一回退品牌 Logo |',
  'guide changelog',
);
write('docs/05-user-guide.md', guide);

let wiki = read('docs/wiki/Home.md');
wiki = replaceOnce(wiki, '统计截至 2026-12-07', '统计截至 2026-12-09', 'wiki date');
wiki = replaceOnce(wiki, 'Version 0.13.32', 'Version 0.13.43', 'wiki version');
write('docs/wiki/Home.md', wiki);

console.log('文档计数校准完成');
