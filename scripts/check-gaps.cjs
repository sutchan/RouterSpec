// Filename: scripts/check-gaps.cjs
// Version: v0.13.11
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);

// 1. 空 features
console.log('--- 空 features ---');
d.filter(r=>!Array.isArray(r.features)||r.features.length===0).forEach(r=>console.log('  ',r.id,r.brand,r.model,r.wifi_standard));

// 2. wifi_standard=无
console.log('--- wifi_standard=无 ---');
d.filter(r=>r.wifi_standard==='无').forEach(r=>console.log('  ',r.id,r.brand,r.model,'| ports:',r.ports,'| desc:',r.description?.slice(0,30)));

// 3. description 是否都含 name
console.log('--- description 抽样 ---');
d.slice(0,3).forEach(r=>console.log('  ',r.id,'=>',r.description?.slice(0,50)));

// 4. Tenda / MikroTik 现有机型与标准
console.log('--- Tenda ---');
d.filter(r=>r.brand==='Tenda').forEach(r=>console.log('  ',r.id,r.model,r.wifi_standard,'| feat:',(r.features||[]).join(',')));
console.log('--- MikroTik ---');
d.filter(r=>r.brand==='MikroTik').forEach(r=>console.log('  ',r.id,r.model,r.wifi_standard,'| feat:',(r.features||[]).join(',')));

// 5. status 分布
const st={}; d.forEach(r=>st[r.status]=(st[r.status]||0)+1);
console.log('--- status 分布 ---', JSON.stringify(st));

// 6. 逐机型是否有 image/product_url 非空
const noImg=d.filter(r=>!r.image); const noUrl=d.filter(r=>!r.product_url);
console.log('--- 缺 image:',noImg.length,' 缺 product_url:',noUrl.length);
