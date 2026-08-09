// Filename: scripts/check-unparsed.cjs
// Version: v0.13.15
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);

console.log('--- 无线速率未解析 ---');
d.filter(r => r.wireless_speed_mbps === undefined).forEach(r => console.log('  ', r.id, '=>', JSON.stringify(r.wireless_speed)));
console.log('--- 端口未解析 ---');
d.filter(r => !r.port_specs).forEach(r => console.log('  ', r.id, '=>', JSON.stringify(r.ports)));
console.log('--- 天线数未解析 ---');
d.filter(r => r.antennas_count === undefined).forEach(r => console.log('  ', r.id, '=>', JSON.stringify(r.antennas)));
