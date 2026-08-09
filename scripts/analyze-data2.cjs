// Filename: scripts/analyze-data2.cjs
// Version: v0.13.9
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);

// "无" 标准机型
console.log('--- wifi_standard="无" ---');
d.filter(r=>r.wifi_standard==='无').forEach(r=>console.log('  ', r.id, r.brand, r.model, '| year', r.release_year));

// 各品牌是否有 WiFi7(WiFi 7 / WiFi 7 BE)
const STD = ['TP-Link','ASUS','Netgear','Xiaomi','Redmi','Huawei','Linksys','H3C','ZTE','Honor','Mercusys','Tenda','Ruijie','Ubiquiti','MikroTik'];
const byBrand = {};
for (const r of d) (byBrand[r.brand] ||= []).push(r);
console.log('--- 各品牌 WiFi7 覆盖 ---');
for (const b of STD) {
  const arr = byBrand[b] || [];
  const w7 = arr.filter(r=>/WiFi 7/.test(r.wifi_standard)).length;
  console.log('  ', b.padEnd(10), '总计', String(arr.length).padStart(2), 'WiFi7', w7);
}

// 8 个早期年份机型明细
console.log('--- 早期年份(<2018)机型 ---');
d.filter(r=>r.release_year<2018).forEach(r=>console.log('  ', r.id, r.brand, r.model, r.release_year, r.wifi_standard));

// wifi 5/6 老机型数量
const old = d.filter(r=>/WiFi 5|WiFi 6(?!E|\+)/.test(r.wifi_standard)).length;
console.log('--- WiFi5/6 老机型数 ---', old, '/', d.length);

// 是否缺图片/SEO 字段
const hasImg = d.filter(r=>'image' in r).length;
const hasDesc = d.filter(r=>'description' in r).length;
const hasUrl = d.filter(r=>'product_url' in r).length;
console.log('--- 扩展字段覆盖 --- image:', hasImg, 'description:', hasDesc, 'product_url:', hasUrl);

// features 多样性
const featSet = new Set();
d.forEach(r=>(r.features||[]).forEach(f=>featSet.add(f)));
console.log('--- 出现的 features 标签数 ---', featSet.size);
console.log('  ', [...featSet].join(', '));
