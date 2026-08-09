// Filename: scripts/probe-fields.cjs
// Version: v0.13.14
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);

console.log('=== ram 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.ram)));
console.log('=== flash 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.flash)));
console.log('=== wireless_speed 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.wireless_speed)));
console.log('=== ports 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.ports)));
console.log('=== antennas 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.antennas)));
console.log('=== dimensions 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.dimensions)));
console.log('=== weight 样例(前15) ===');
d.slice(0,15).forEach(r=>console.log('  ', r.id, '=>', JSON.stringify(r.weight)));
