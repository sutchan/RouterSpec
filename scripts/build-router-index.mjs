// Filename: scripts/build-router-index.mjs
// Version: v0.13.24

// 生成客户端精简索引：只保留列表/卡片/快速预览/比较栏所需字段，全量数据留在服务端
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const sourcePath = resolve(root, 'public/data/routers.json');
const targetPath = resolve(root, 'public/data/routers.index.json');

export const INDEX_FIELDS = [
  'id',
  'brand',
  'brand_zh',
  'model',
  'name',
  'price_range',
  'release_date',
  'wifi_standard',
  'wireless_speed',
  'cpu',
  'ram',
  'flash',
  'ports',
  'features',
  'status',
];

const source = JSON.parse(readFileSync(sourcePath, 'utf8'));
if (!Array.isArray(source)) throw new Error('routers.json 必须是数组');

const seen = new Set();
const index = source.map((router) => {
  if (!router || typeof router.id !== 'string' || seen.has(router.id)) {
    throw new Error(`数据中存在缺失或重复的 id：${String(router?.id)}`);
  }
  seen.add(router.id);
  const item = {};
  for (const field of INDEX_FIELDS) {
    if (router[field] === undefined || router[field] === null) {
      throw new Error(`${router.id} 缺少索引字段 ${field}`);
    }
    item[field] = router[field];
  }
  return item;
});

writeFileSync(targetPath, `${JSON.stringify(index, null, 2)}\n`, 'utf8');
console.log(
  `生成 ${index.length} 条精简索引，${statSync(targetPath).size} 字节（源数据 ${statSync(sourcePath).size} 字节）`,
);
