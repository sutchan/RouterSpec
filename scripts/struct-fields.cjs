// Filename: scripts/struct-fields.cjs
// Version: v0.13.15
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);

// 内存单位 -> MB
function toMB(v) {
  if (!v) return undefined;
  const m = String(v).match(/([\d.]+)\s*(GB|MB|G|M)/i);
  if (!m) return undefined;
  const n = parseFloat(m[1]);
  const unit = m[2].toUpperCase();
  return unit === 'GB' || unit === 'G' ? Math.round(n * 1024) : Math.round(n);
}

// 无线速率：取首段 BE22000 / AX1800 / AXE7800 的数字（无 Wi-Fi 机型返回 undefined）
function toSpeedMbps(v) {
  if (!v) return undefined;
  if (/N\/A|无|Router|Gateway/i.test(v)) return undefined;
  const m = String(v).match(/(BE|AXE|AX|AC)\s*(\d+)/i);
  return m ? parseInt(m[2], 10) : undefined;
}

// 端口解析： "2x 10G WAN/LAN, 4x 2.5G LAN, 2x USB 3.0" 或 "2x GbE" 或 "1x GbE PoE"
function parsePorts(v) {
  if (!v) return undefined;
  const clean = String(v).replace(/\.\.\./g, ' '); // 清理省略号
  const out = [];
  const parts = clean.split(',').map(x => x.trim()).filter(Boolean);
  const speedMap = { 'GbE': '1G', 'FE': '100M', 'Fast': '100M', 'PoE': 'PoE', 'PoE-in': 'PoE', 'eSATA': 'eSATA' };
  for (const part of parts) {
    const m = part.match(/(\d+)\s*x?\s*([\d.]+\s*[A-Za-z]*|GbE|FE|Fast|PoE[\w-]*|eSATA)?\s*(WAN\/LAN|WAN|LAN|USB|SFP|Console|PoE[\w-]*|eSATA)?/i);
    if (!m || !m[1]) continue;
    const count = parseInt(m[1], 10);
    let speed = (m[2] || '').trim();
    let rawType = (m[3] || '').toUpperCase();
    // 速度归一
    for (const [k, val] of Object.entries(speedMap)) if (speed.toUpperCase().includes(k.toUpperCase())) speed = val;
    // 类型判定（无标注默认 LAN）
    let type = 'LAN';
    if (rawType.includes('WAN/LAN')) type = 'WAN/LAN';
    else if (rawType.startsWith('WAN')) type = 'WAN';
    else if (rawType.startsWith('USB')) type = 'USB';
    else if (rawType.startsWith('SFP')) type = 'SFP';
    else if (rawType.startsWith('CONSOLE')) type = 'Console';
    else if (rawType.startsWith('POE') || rawType.startsWith('ESATA')) type = 'LAN'; // 附属属性，归入 LAN 物理口
    out.push({ count, speed, type });
  }
  return out.length ? out : undefined;
}

// 天线数
function toAntennas(v) {
  if (!v) return undefined;
  const m = String(v).match(/(\d+)\s*x/i);
  return m ? parseInt(m[1], 10) : undefined;
}

// 尺寸 mm 三元组（兼容 x / × / X 分隔）
function toDims(v) {
  if (!v) return undefined;
  const nums = String(v).replace(/mm/gi, '').match(/[\d.]+/g);
  if (nums && nums.length >= 3) {
    return [parseFloat(nums[0]), parseFloat(nums[1]), parseFloat(nums[2])];
  }
  return undefined;
}

// 重量 -> g
function toWeightG(v) {
  if (!v) return undefined;
  const m = String(v).match(/([\d.]+)\s*(kg|g)/i);
  if (!m) return undefined;
  const n = parseFloat(m[1]);
  return m[2].toLowerCase() === 'kg' ? Math.round(n * 1000) : Math.round(n);
}

let n = { ram: 0, speed: 0, ports: 0, ant: 0, dim: 0, wt: 0 };
for (const r of d) {
  if (r.ram_mb === undefined) { r.ram_mb = toMB(r.ram); if (r.ram_mb !== undefined) n.ram++; }
  if (r.wireless_speed_mbps === undefined) { r.wireless_speed_mbps = toSpeedMbps(r.wireless_speed); if (r.wireless_speed_mbps !== undefined) n.speed++; }
  if (!r.port_specs) { r.port_specs = parsePorts(r.ports); if (r.port_specs) n.ports++; }
  if (r.antennas_count === undefined) { r.antennas_count = toAntennas(r.antennas); if (r.antennas_count !== undefined) n.ant++; }
  if (!r.dimensions_mm) { r.dimensions_mm = toDims(r.dimensions); if (r.dimensions_mm) n.dim++; }
  if (r.weight_g === undefined) { r.weight_g = toWeightG(r.weight); if (r.weight_g !== undefined) n.wt++; }
}

fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n', 'utf8');
console.log('结构化字段填充统计:');
console.log(`  ram_mb:${n.ram}  wireless_speed_mbps:${n.speed}  port_specs:${n.ports}  antennas_count:${n.ant}  dimensions_mm:${n.dim}  weight_g:${n.wt}`);
console.log('总数:', d.length);

// 抽样验证
const sample = d.find(r => r.id === 'tp-link-archer-be900');
console.log('抽样 tp-link-archer-be900:');
console.log('  ram_mb=', sample.ram_mb, ' wireless_speed_mbps=', sample.wireless_speed_mbps);
console.log('  port_specs=', JSON.stringify(sample.port_specs));
console.log('  antennas_count=', sample.antennas_count, ' dimensions_mm=', JSON.stringify(sample.dimensions_mm), ' weight_g=', sample.weight_g);
