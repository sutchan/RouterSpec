// Filename: scripts/fmt-routers.cjs
// Version: v0.13.9
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1); // 去 BOM
const d = JSON.parse(s);
fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n', 'utf8');
console.log('格式化完成, 总数=' + d.length);
