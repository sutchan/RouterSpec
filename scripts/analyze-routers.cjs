const fs = require('fs');
const d = JSON.parse(fs.readFileSync('public/data/routers.json', 'utf8'));
const byBrand = {};
d.forEach(r => { byBrand[r.brand] = (byBrand[r.brand] || 0) + 1; });
console.log('total:', d.length);
console.log('byBrand:', JSON.stringify(byBrand, null, 2));
const ids = d.map(r => r.id);
const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
console.log('dupIds:', dup);
// 字段完整性检查
const keys = new Set();
d.forEach(r => Object.keys(r).forEach(k => keys.add(k)));
console.log('fields:', [...keys].join(', '));
// 缺型号/品牌/名称的条目
d.forEach(r => {
  const miss = [];
  if (!r.brand) miss.push('brand');
  if (!r.model) miss.push('model');
  if (!r.name) miss.push('name');
  if (miss.length) console.log('MISSING', r.id, miss.join(','));
});
