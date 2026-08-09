// Filename: scripts/complete-data.cjs
// Version: v0.13.11
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);

// 品牌主图与官网
const BRAND_META = {
  'TP-Link':  { img: '/images/routers/tp-link.svg',  site: 'https://www.tp-link.com' },
  'ASUS':     { img: '/images/routers/asus.svg',     site: 'https://www.asus.com' },
  'Netgear':  { img: '/images/routers/netgear.svg',  site: 'https://www.netgear.com' },
  'Xiaomi':   { img: '/images/routers/xiaomi.svg',   site: 'https://www.mi.com' },
  'Redmi':    { img: '/images/routers/redmi.svg',    site: 'https://www.mi.com' },
  'Huawei':   { img: '/images/routers/huawei.svg',   site: 'https://consumer.huawei.com' },
  'Linksys':  { img: '/images/routers/linksys.svg',  site: 'https://www.linksys.com' },
  'H3C':      { img: '/images/routers/h3c.svg',      site: 'https://www.h3c.com' },
  'ZTE':      { img: '/images/routers/zte.svg',      site: 'https://www.zte.com.cn' },
  'Honor':    { img: '/images/routers/honor.svg',    site: 'https://www.honor.com' },
  'Mercusys': { img: '/images/routers/mercusys.svg', site: 'https://www.mercusys.com' },
  'Tenda':    { img: '/images/routers/tenda.svg',    site: 'https://www.tenda.com.cn' },
  'Ruijie':   { img: '/images/routers/ruijie.svg',   site: 'https://www.ruijie.com.cn' },
  'Ubiquiti': { img: '/images/routers/ubiquiti.svg', site: 'https://ui.com' },
  'MikroTik': { img: '/images/routers/mikrotik.svg', site: 'https://mikrotik.com' },
};

// wifi_standard 归一
const STD_MAP = { 'WiFi 7 BE': 'WiFi 7', 'WiFi 6+': 'WiFi 6', 'WiFi 6E': 'WiFi 6E', 'WiFi 6': 'WiFi 6', 'WiFi 5': 'WiFi 5', '无': '无' };

// features 同义词归一
const FEAT_MAP = {
  'Triple-Level Game Acceleration': 'Game Acceleration',
  'Game Acceleration': 'Gaming',
  'Game Turbo': 'Gaming',
  'Gaming': 'Gaming',
  'Gaming Port': 'Gaming',
  'AiMesh': 'Mesh',
  'EasyMesh': 'Mesh',
  'Magic Mesh': 'Mesh',
  'Mesh': 'Mesh',
  'Whole-Home': 'Mesh',
  'Link Turbo': 'Mesh',
  'HarmonyOS Mesh': 'Mesh',
  'Xiaomi Mesh': 'Mesh',
  'HomeShield': 'Security',
  'AiProtection': 'Security',
  'WPA3': 'Security',
  'VPN': 'VPN',
  '10G Ports': '10G Port',
  '10G Backhaul': '10G Port',
  '2.5G Port': '2.5G Port',
  'Tri-band': 'Tri-band',
  'Dual-band': 'Dual-band',
  'IoT Gateway': 'IoT',
  'USB Port': 'USB',
  'PoE+': 'PoE',
  'BE11000': 'BE11000',
  'Starlink': 'Starlink',
  'NFC': 'NFC',
};

function normFeatures(arr) {
  const out = new Set();
  for (const f of (arr || [])) {
    const key = FEAT_MAP[f];
    if (key) out.add(key);
    else out.add(f); // 未知标签保留原值
  }
  return [...out];
}

let nImg=0, nDesc=0, nUrl=0, nStatus=0, nStd=0, nFeat=0;
for (const r of d) {
  const meta = BRAND_META[r.brand] || { img: '/images/placeholder-router.svg', site: '' };
  // image
  if (!r.image) { r.image = meta.img; nImg++; }
  // product_url
  if (!r.product_url) { r.product_url = meta.site ? meta.site + '/' : ''; nUrl++; }
  // status
  if (!r.status) {
    r.status = (r.release_year < 2020) ? 'discontinued' : 'active';
    nStatus++;
  }
  // description
  if (!r.description) {
    const std = r.wifi_standard && STD_MAP[r.wifi_standard] ? STD_MAP[r.wifi_standard] : r.wifi_standard;
    const featTxt = (r.features || []).slice(0, 3).join('、');
    r.description = `${r.name} 是 ${r.brand_zh} 推出的 ${std} 标准${/BE|WiFi 7/.test(std||'') ? '高端' : ''}路由器，发布于 ${r.release_date}。无线速率 ${r.wireless_speed}，搭载 ${r.cpu}，配备 ${r.ram} 内存。${featTxt ? '主要特性：' + featTxt + '。' : ''}`;
    nDesc++;
  }
  // wifi_standard 归一
  if (STD_MAP[r.wifi_standard] && STD_MAP[r.wifi_standard] !== r.wifi_standard) {
    r.wifi_standard = STD_MAP[r.wifi_standard]; nStd++;
  }
  // features 归一
  const nf = normFeatures(r.features);
  if (JSON.stringify(nf) !== JSON.stringify(r.features || [])) { r.features = nf; nFeat++; }
}

fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n', 'utf8');
console.log(`补全完成 -> image:${nImg} description:${nDesc} product_url:${nUrl} status:${nStatus} std归一:${nStd} features归一:${nFeat}`);
console.log('总数:', d.length);
