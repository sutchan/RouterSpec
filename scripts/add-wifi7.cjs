// Filename: scripts/add-wifi7.cjs
// Version: v0.13.9
// 批量新增 WiFi 7 路由器型号，并修正误标的标准。
const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, '..', 'public', 'data', 'routers.json');
const ZH = {
  'TP-Link': '普联', ASUS: '华硕', Netgear: '网件', Xiaomi: '小米',
  Redmi: '红米', Huawei: '华为', Linksys: '领势', H3C: '新华三',
  ZTE: '中兴', Honor: '荣耀', Mercusys: '水星网络', Tenda: '腾达',
  Ruijie: '锐捷', Ubiquiti: '优倍快', MikroTik: '微客',
};

const raw = fs.readFileSync(DATA, 'utf8');
const data = JSON.parse(raw);
const ids = new Set(data.map((r) => r.id));

// 修正误标：Linksys Velop AX4200 实为 WiFi 6E
const ax4200 = data.find((r) => r.id === 'linksys-velop-ax4200');
if (ax4200 && ax4200.wifi_standard === 'WiFi 7') {
  ax4200.wifi_standard = 'WiFi 6E';
  console.log('修正 linksys-velop-ax4200 -> WiFi 6E');
}

const newRouters = [
  // TP-Link
  { id: 'tp-link-deco-be85', brand: 'TP-Link', model: 'Deco BE85', price_range: '¥3500-¥4500', release_date: '2023', release_year: 2023, wifi_standard: 'WiFi 7 BE', cpu: 'Qualcomm (4-core 2.2GHz)', ram: '2GB', flash: '512MB', wireless_speed: 'BE22000 (1376+5760+14400 Mbps)', ports: '2x 10G WAN/LAN, 2x 2.5G LAN', features: ['EasyMesh', 'HomeShield', '10G Ports'], chipset: 'Qualcomm', antennas: '12x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '125 × 125 × 255 mm', weight: '1.2 kg' },
  { id: 'tp-link-deco-be75', brand: 'TP-Link', model: 'Deco BE75', price_range: '¥2000-¥2800', release_date: '2023', release_year: 2023, wifi_standard: 'WiFi 7 BE', cpu: 'Qualcomm (4-core 1.5GHz)', ram: '1GB', flash: '256MB', wireless_speed: 'BE19000 (1376+5760+11520 Mbps)', ports: '2x 2.5G WAN/LAN', features: ['EasyMesh', 'HomeShield'], chipset: 'Qualcomm', antennas: '8x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '110 × 110 × 210 mm', weight: '0.9 kg' },
  { id: 'tp-link-archer-be200', brand: 'TP-Link', model: 'Archer BE200', price_range: '¥1200-¥1600', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'MediaTek (2-core 1.3GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE3600 (688+2882 Mbps)', ports: '1x 2.5G WAN, 4x 1G LAN', features: ['EasyMesh', 'HomeShield'], chipset: 'MediaTek', antennas: '4x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '200 × 150 × 50 mm', weight: '0.5 kg' },
  // ASUS
  { id: 'asus-rt-be58u', brand: 'ASUS', model: 'RT-BE58U', price_range: '¥1200-¥1600', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Broadcom (4-core 2.0GHz)', ram: '1GB', flash: '256MB', wireless_speed: 'BE5800 (688+4323 Mbps)', ports: '1x 2.5G WAN, 4x 1G LAN, 1x USB 3.0', features: ['AiMesh', 'AiProtection', '2.5G Port'], chipset: 'Broadcom', antennas: '4x External', protocols: ['IPv6', 'WPA3', 'AiMesh'], dimensions: '230 × 160 × 60 mm', weight: '0.7 kg' },
  { id: 'asus-tuf-be3600', brand: 'ASUS', model: 'TUF-BE3600', price_range: '¥800-¥1100', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Broadcom (2-core 2.0GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE3600 (688+2882 Mbps)', ports: '1x 2.5G WAN, 4x 1G LAN', features: ['AiMesh', 'AiProtection', 'Gaming'], chipset: 'Broadcom', antennas: '2x External', protocols: ['IPv6', 'WPA3', 'AiMesh'], dimensions: '200 × 130 × 50 mm', weight: '0.5 kg' },
  { id: 'asus-zenwifi-bt10', brand: 'ASUS', model: 'ZenWiFi BT10', price_range: '¥2200-¥3000', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7 BE', cpu: 'Broadcom (4-core 2.0GHz)', ram: '1GB', flash: '256MB', wireless_speed: 'BE11000 (688+4323+5760 Mbps)', ports: '1x 2.5G WAN, 3x 1G LAN', features: ['AiMesh', 'AiProtection', 'Tri-band'], chipset: 'Broadcom', antennas: '6x Internal', protocols: ['IPv6', 'WPA3', 'AiMesh'], dimensions: '110 × 110 × 180 mm', weight: '0.8 kg' },
  // Netgear
  { id: 'netgear-nighthawk-rs200', brand: 'Netgear', model: 'Nighthawk RS200', price_range: '¥900-¥1300', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Broadcom (2-core 1.5GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE7200 (1376+5760 Mbps)', ports: '1x 2.5G WAN, 4x 1G LAN', features: ['Nighthawk App', 'WPA3'], chipset: 'Broadcom', antennas: '4x Internal', protocols: ['IPv6', 'WPA3'], dimensions: '250 × 90 × 60 mm', weight: '0.6 kg' },
  { id: 'netgear-nighthawk-rs300', brand: 'Netgear', model: 'Nighthawk RS300', price_range: '¥1100-¥1500', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Broadcom (2-core 1.8GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE9300 (1376+5760+2160 Mbps)', ports: '1x 2.5G WAN, 4x 1G LAN', features: ['Nighthawk App', 'WPA3', 'Tri-band'], chipset: 'Broadcom', antennas: '6x Internal', protocols: ['IPv6', 'WPA3'], dimensions: '260 × 100 × 60 mm', weight: '0.7 kg' },
  // Xiaomi / Redmi
  { id: 'xiaomi-be3600-pro', brand: 'Xiaomi', model: 'Mi Router BE3600 Pro', price_range: '¥300-¥450', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Qualcomm (2-core 1.0GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE3600 (688+2882 Mbps)', ports: '1x 2.5G WAN, 3x 1G LAN', features: ['Xiaomi Mesh', 'IoT Gateway'], chipset: 'Qualcomm', antennas: '4x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '200 × 150 × 50 mm', weight: '0.4 kg' },
  { id: 'redmi-be5000', brand: 'Redmi', model: 'Redmi Router BE5000', price_range: '¥250-¥350', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'MediaTek (2-core 1.0GHz)', ram: '256MB', flash: '128MB', wireless_speed: 'BE5000 (688+4323 Mbps)', ports: '1x 2.5G WAN, 3x 1G LAN', features: ['Xiaomi Mesh'], chipset: 'MediaTek', antennas: '4x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '190 × 140 × 45 mm', weight: '0.3 kg' },
  // Huawei
  { id: 'huawei-be3-pro-25g', brand: 'Huawei', model: 'Router BE3 Pro 2.5G', price_range: '¥400-¥550', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Hi5651T (4-core 1.4GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE3600 (688+2882 Mbps)', ports: '1x 2.5G WAN, 3x 1G LAN', features: ['HarmonyOS Mesh', 'Game Turbo'], chipset: 'HiSilicon', antennas: '4x Internal', protocols: ['IPv6', 'WPA3'], dimensions: '210 × 150 × 50 mm', weight: '0.4 kg' },
  // H3C
  { id: 'h3c-magic-be18000', brand: 'H3C', model: 'Magic BE18000', price_range: '¥2500-¥3200', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7 BE', cpu: 'Qualcomm (4-core 2.2GHz)', ram: '1GB', flash: '256MB', wireless_speed: 'BE18000 (1376+5760+10800 Mbps)', ports: '2x 10G WAN/LAN, 4x 2.5G LAN', features: ['EasyMesh', '10G Ports'], chipset: 'Qualcomm', antennas: '8x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '260 × 200 × 80 mm', weight: '1.0 kg' },
  // ZTE
  { id: 'zte-wentian-be7200-pro', brand: 'ZTE', model: '问天 BE7200 Pro', price_range: '¥600-¥800', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'ZX279133 (2-core 1.2GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE7200 (1376+5760 Mbps)', ports: '1x 2.5G WAN, 3x 1G LAN', features: ['EasyMesh', 'Game Turbo'], chipset: 'ZTE', antennas: '6x External', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '240 × 160 × 60 mm', weight: '0.6 kg' },
  // Honor
  { id: 'honor-router-be3-pro', brand: 'Honor', model: 'Router BE3 Pro', price_range: '¥350-¥450', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Hi5651L (2-core 1.2GHz)', ram: '256MB', flash: '128MB', wireless_speed: 'BE3600 (688+2882 Mbps)', ports: '1x 2.5G WAN, 3x 1G LAN', features: ['Link Turbo', 'HarmonyOS Mesh'], chipset: 'HiSilicon', antennas: '4x Internal', protocols: ['IPv6', 'WPA3'], dimensions: '200 × 140 × 45 mm', weight: '0.3 kg' },
  // Mercusys
  { id: 'mercusys-halo-be25', brand: 'Mercusys', model: 'Halo BE25', price_range: '¥500-¥700', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'MediaTek (2-core 1.0GHz)', ram: '256MB', flash: '128MB', wireless_speed: 'BE5000 (688+4323 Mbps)', ports: '2x 2.5G WAN/LAN', features: ['EasyMesh', 'Whole-Home'], chipset: 'MediaTek', antennas: '4x Internal', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '110 × 110 × 110 mm', weight: '0.4 kg' },
  // Ruijie
  { id: 'ruijie-rg-be72', brand: 'Ruijie', model: 'RG-BE72', price_range: '¥700-¥900', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'MediaTek (2-core 1.2GHz)', ram: '512MB', flash: '128MB', wireless_speed: 'BE7200 (1376+5760 Mbps)', ports: '1x 2.5G WAN, 4x 1G LAN', features: ['EasyMesh', 'Starlink'], chipset: 'MediaTek', antennas: '6x External', protocols: ['IPv6', 'WPA3', 'EasyMesh'], dimensions: '250 × 160 × 60 mm', weight: '0.6 kg' },
  // Ubiquiti
  { id: 'ubiquiti-u7-pro', brand: 'Ubiquiti', model: 'U7 Pro', price_range: '¥1500-¥1900', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Qualcomm (4-core 1.5GHz)', ram: '1GB', flash: '256MB', wireless_speed: 'BE8700 (688+5760+2160 Mbps)', ports: '1x 2.5G LAN', features: ['UniFi', 'PoE+', 'Tri-band'], chipset: 'Qualcomm', antennas: '6x Internal', protocols: ['IPv6', 'WPA3'], dimensions: '200 × 200 × 40 mm', weight: '0.7 kg' },
  { id: 'ubiquiti-u7-pro-max', brand: 'Ubiquiti', model: 'U7 Pro Max', price_range: '¥2200-¥2800', release_date: '2024', release_year: 2024, wifi_standard: 'WiFi 7', cpu: 'Qualcomm (4-core 1.5GHz)', ram: '1GB', flash: '256MB', wireless_speed: 'BE11000 (688+5760+4323 Mbps)', ports: '1x 2.5G LAN', features: ['UniFi', 'PoE+', 'Tri-band', '10G Backhaul'], chipset: 'Qualcomm', antennas: '8x Internal', protocols: ['IPv6', 'WPA3'], dimensions: '220 × 220 × 45 mm', weight: '0.9 kg' },
];

let added = 0;
for (const r of newRouters) {
  if (ids.has(r.id)) {
    console.log('跳过已存在: ' + r.id);
    continue;
  }
  r.brand_zh = ZH[r.brand] || r.brand;
  r.name = `${r.brand} ${r.model}`;
  data.push(r);
  ids.add(r.id);
  added++;
  console.log('新增: ' + r.name + ' [' + r.id + ']');
}

fs.writeFileSync(DATA, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`完成：新增 ${added} 款，总计 ${data.length} 款`);
