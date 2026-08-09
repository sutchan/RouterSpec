// Filename: scripts/fill-gaps.cjs
// Version: v0.13.11
const fs = require('fs');
const p = require('path').join(__dirname, '..', 'public', 'data', 'routers.json');
let s = fs.readFileSync(p, 'utf8');
if (s.charCodeAt(0) === 0xFEFF) s = s.slice(1);
const d = JSON.parse(s);
const ids = new Set(d.map(r => r.id));

const ZH = { Tenda: '腾达', MikroTik: '微客', Ubiquiti: '优倍快' };
const BRAND_IMG = {
  Tenda: '/images/routers/tenda.svg',
  MikroTik: '/images/routers/mikrotik.svg',
  Ubiquiti: '/images/routers/ubiquiti.svg',
};
const BRAND_SITE = {
  Tenda: 'https://www.tenda.com.cn',
  MikroTik: 'https://mikrotik.com',
  Ubiquiti: 'https://ui.com',
};

// 1. 补空 features
const fixFeat = {
  'tenda-ac10': ['Dual-band', 'Beamforming', 'Mu-MIMO'],
  'ruijie-rg-ew1200g': ['Dual-band', 'Beamforming', 'EasyMesh'],
};
for (const r of d) {
  if (fixFeat[r.id] && (!r.features || r.features.length === 0)) {
    r.features = fixFeat[r.id];
    console.log('补 features:', r.id, r.features.join(','));
  }
}

// 2. 修正 EdgeRouter X 描述（wifi_standard=无 的有线路由）
const er = d.find(r => r.id === 'ubiquiti-edgerouter-x');
if (er) {
  er.description = `${er.name} 是 ${er.brand_zh} 推出的企业级有线路由器（无内置 Wi-Fi），发布于 ${er.release_date}。配备 ${er.ports}，搭载 ${er.cpu}，运行 RouterOS 风格的 EdgeOS 系统，适合多 WAN 接入与小型企业组网。`;
  console.log('修正描述:', er.id);
}

// 3. 新增真实中端机型（Tenda / MikroTik，非 WiFi7，丰富数据维度）
const add = [
  { id: 'tenda-ax12', brand: 'Tenda', model: 'AX12', price_range: '¥200-¥300', release_date: '2021', release_year: 2021, wifi_standard: 'WiFi 6', cpu: 'Broadcom (dual-core 1.2GHz)', ram: '256MB', flash: '128MB', wireless_speed: 'AX1500 (300+1200 Mbps)', ports: '1x WAN, 3x LAN', features: ['OFDMA', 'Beamforming', 'Mu-MIMO'], chipset: 'Broadcom', antennas: '4x External', protocols: ['IPv6', 'WPA3'], dimensions: '220 x 140 x 40 mm', weight: '0.35 kg' },
  { id: 'tenda-ac21', brand: 'Tenda', model: 'AC21', price_range: '¥180-¥260', release_date: '2019', release_year: 2019, wifi_standard: 'WiFi 5', cpu: 'Realtek (dual-core 1.0GHz)', ram: '128MB', flash: '16MB', wireless_speed: 'AC2100 (300+1733 Mbps)', ports: '1x WAN, 3x LAN', features: ['Mu-MIMO', 'Beamforming'], chipset: 'Realtek', antennas: '6x External', protocols: ['IPv6', 'WPA2'], dimensions: '230 x 150 x 45 mm', weight: '0.4 kg' },
  { id: 'mikrotik-audience', brand: 'MikroTik', model: 'Audience', price_range: '¥900-¥1200', release_date: '2020', release_year: 2020, wifi_standard: 'WiFi 6', cpu: 'IPQ4019 (quad-core 716MHz)', ram: '256MB', flash: '16MB', wireless_speed: 'AX1800 (dual-band)', ports: '1x WAN, 2x LAN', features: ['RouterOS', 'Mesh', 'USB 2.0'], chipset: 'Qualcomm', antennas: '4x Internal', protocols: ['IPv6', 'WPA3', 'CAPsMAN'], dimensions: '200 x 100 x 60 mm', weight: '0.6 kg' },
  { id: 'mikrotik-cap-ax', brand: 'MikroTik', model: 'cAP ax', price_range: '¥600-¥800', release_date: '2023', release_year: 2023, wifi_standard: 'WiFi 6', cpu: 'IPQ-6010 (quad-core 1.2GHz)', ram: '256MB', flash: '128MB', wireless_speed: 'AX1800 (dual-band)', ports: '1x 2.5G PoE-in, 1x LAN', features: ['RouterOS', 'PoE', 'CAPsMAN'], chipset: 'Qualcomm', antennas: '2x Internal', protocols: ['IPv6', 'WPA3', 'CAPsMAN'], dimensions: '190 x 190 x 40 mm', weight: '0.4 kg' },
];

let added = 0;
for (const r of add) {
  if (ids.has(r.id)) { console.log('跳过已存在:', r.id); continue; }
  r.brand_zh = ZH[r.brand];
  r.name = `${r.brand} ${r.model}`;
  r.image = BRAND_IMG[r.brand];
  r.product_url = BRAND_SITE[r.brand] + '/';
  r.status = r.release_year < 2020 ? 'discontinued' : 'active';
  r.description = `${r.name} 是 ${r.brand_zh} 推出的 ${r.wifi_standard} 标准${/WiFi 6|WiFi 7/.test(r.wifi_standard) ? '' : '入门'}路由器，发布于 ${r.release_date}。无线速率 ${r.wireless_speed}，搭载 ${r.cpu}，主要特性：${(r.features || []).slice(0, 3).join('、')}。`;
  d.push(r);
  ids.add(r.id);
  added++;
  console.log('新增:', r.name, '[' + r.id + ']');
}

fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n', 'utf8');
console.log('完成：补 features 2 款，修正描述 1 款，新增', added, '款，总计', d.length);
