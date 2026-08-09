// Filename: scripts/analyze-data.cjs
// Version: v0.13.9
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);
const n = d.length;
console.log('总数:', n);

// 必填字段缺失统计
const req = ['id','brand','brand_zh','model','name','price_range','release_date','release_year','wifi_standard','cpu','ram','flash','wireless_speed','ports','features','chipset','antennas','protocols','dimensions','weight'];
const missing = {};
for (const k of req) missing[k] = 0;
const emptyVal = {};
for (const k of req) emptyVal[k] = 0;
for (const r of d) {
  for (const k of req) {
    if (!(k in r)) missing[k]++;
    else if (r[k] === '' || r[k] == null) emptyVal[k]++;
  }
}
console.log('--- 字段缺失(字段不在对象中) ---');
for (const k of req) if (missing[k]) console.log('  ', k, ':', missing[k]);
console.log('--- 字段为空值 ---');
for (const k of req) if (emptyVal[k]) console.log('  ', k, ':', emptyVal[k]);

// wifi_standard 分布
const stdCount = {};
for (const r of d) stdCount[r.wifi_standard] = (stdCount[r.wifi_standard]||0)+1;
console.log('--- wifi_standard 分布 ---');
Object.entries(stdCount).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log('  ', k, ':', v));

// 品牌分布
const brandCount = {};
for (const r of d) brandCount[r.brand] = (brandCount[r.brand]||0)+1;
console.log('--- 品牌分布 ---');
Object.entries(brandCount).sort((a,b)=>b[1]-a[1]).forEach(([k,v])=>console.log('  ', k, ':', v));

// release_year 异常
const years = d.map(r=>r.release_year).filter(y=>typeof y!=='number'||y<2018||y>2026);
console.log('--- release_year 异常(<2018或>2026或非数字) ---', years.length);
years.forEach(y=>console.log('  ', y));

// price_range 格式
const badPrice = d.filter(r=>!/^¥[\d,]+-¥[\d,]+$/.test(r.price_range));
console.log('--- price_range 格式异常 ---', badPrice.length);
badPrice.slice(0,10).forEach(r=>console.log('  ', r.id, '->', r.price_range));

// id 重复
const seen = {}; const dup = [];
for (const r of d) { if (seen[r.id]) dup.push(r.id); else seen[r.id]=1; }
console.log('--- 重复 id ---', dup.length, dup.join(','));

// 品牌 brand 不在 15 标准品牌
const STD = ['TP-Link','ASUS','Netgear','Xiaomi','Redmi','Huawei','Linksys','H3C','ZTE','Honor','Mercusys','Tenda','Ruijie','Ubiquiti','MikroTik'];
const oddBrand = [...new Set(d.map(r=>r.brand).filter(b=>!STD.includes(b)))];
console.log('--- 非标准 brand 值 ---', oddBrand.join(',') || '无');

// features/protocols 空数组
const emptyArr = d.filter(r=>!Array.isArray(r.features)||r.features.length===0).map(r=>r.id);
console.log('--- features 空 ---', emptyArr.length, emptyArr.join(','));
const emptyPro = d.filter(r=>!Array.isArray(r.protocols)||r.protocols.length===0).map(r=>r.id);
console.log('--- protocols 空 ---', emptyPro.length, emptyPro.join(','));
