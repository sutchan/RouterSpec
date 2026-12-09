// 一次性正名与纠错：将疑似虚构/错名的 5 个型号改写为官网可核实的真实型号。
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const dataPath = resolve(root, 'data/routers.json');
const routers = JSON.parse(readFileSync(dataPath, 'utf8'));

const patches = [
  {
    from: 'tp-link-archer-be23000',
    to: {
      id: 'tp-link-archer-be230',
      model: 'Archer BE230',
      name: 'TP-Link Archer BE230',
      release_date: '2024',
      price_range: '¥600-¥800',
      wireless_speed: 'BE3600 (688+2882 Mbps)',
      cpu: 'N/A',
      ram: 'N/A',
      flash: 'N/A',
      ports: '1x 2.5G WAN, 1x 2.5G LAN, 3x 1G LAN, 1x USB 3.0',
      features: ['Mesh', 'HomeShield', 'MLO'],
      source_note: 'TP-Link 官网 Archer BE230：BE3600 双频，2.5G WAN + 2.5G LAN + 3×1G LAN。',
    },
  },
  {
    from: 'tp-link-archer-be19000',
    to: {
      id: 'tp-link-archer-ge800',
      model: 'Archer GE800',
      name: 'TP-Link Archer GE800',
      release_date: '2024',
      price_range: '¥3500-¥4500',
      wireless_speed: 'BE19000 (1376+5764+11528 Mbps)',
      cpu: 'Quad-core 2.2GHz',
      ram: 'N/A',
      flash: 'N/A',
      ports: '2x 10G WAN/LAN, 4x 2.5G LAN',
      features: ['Mesh', 'Game Accelerator', 'RGB', 'MLO'],
      source_note: 'TP-Link 官网 Archer GE800：BE19000 三频电竞路由，2×10G + 4×2.5G。',
    },
  },
  {
    from: 'xiaomi-router-be7000t',
    to: {
      id: 'xiaomi-router-be3600-25g',
      model: 'Router BE3600 2.5G Edition',
      name: 'Xiaomi Router BE3600 2.5G Edition',
      release_date: '2024',
      price_range: '¥200-¥300',
      wireless_speed: 'BE3600 (688+2882 Mbps)',
      cpu: 'Dual-core 1.0GHz',
      ram: '512MB',
      flash: 'N/A',
      ports: '1x 2.5G WAN, 3x 1G LAN',
      features: ['Mesh', 'MLO', 'OFDMA'],
      source_note: '小米商城 BE3600 2.5G 版：BE3600，2.5G 自适应 WAN，3×1G LAN。',
    },
  },
  {
    from: 'mercusys-halo-be25',
    to: {
      id: 'mercusys-halo-h25be',
      model: 'Halo H25BE',
      name: 'Mercusys Halo H25BE',
      release_date: '2024',
      price_range: '¥400-¥600',
      wireless_speed: 'BE3600 (688+2882 Mbps)',
      cpu: 'N/A',
      ram: 'N/A',
      flash: 'N/A',
      ports: '3x 1G WAN/LAN (per unit)',
      features: ['Mesh', 'MLO', 'WPA3'],
      source_note: 'Mercusys 官网 Halo H25BE：BE3600 双频 Mesh，每台 3×1G WAN/LAN。',
    },
  },
  {
    from: 'zte-wentian-be7200-pro',
    to: {
      id: 'zte-wentian-be7200-pro-plus',
      model: '问天 BE7200 Pro+',
      name: 'ZTE 问天 BE7200 Pro+',
      release_date: '2024',
      price_range: '¥550-¥700',
      wireless_speed: 'BE7200 (1376+5764 Mbps)',
      cpu: 'ZTE ZX279133 (8-core NPU)',
      ram: '1GB DDR4',
      flash: 'N/A',
      ports: '2x 2.5G WAN/LAN, 3x 1G LAN, 1x USB 3.0',
      features: ['Mesh', 'Gaming', 'MLO', 'NAS'],
      source_note: '中兴官网问天 BE7200 Pro+：双 2.5G + 3×1G，1GB 内存，USB 3.0。',
    },
  },
];

for (const patch of patches) {
  const record = routers.find((r) => r.id === patch.from);
  if (!record) throw new Error(`missing record ${patch.from}`);
  if (routers.some((r) => r.id !== patch.from && r.id === patch.to.id)) {
    throw new Error(`duplicate target id ${patch.to.id}`);
  }
  Object.assign(record, patch.to);
}

writeFileSync(dataPath, `${JSON.stringify(routers, null, 2)}\n`, 'utf8');
console.log(`已修正 ${patches.length} 个型号，共 ${routers.length} 款`);
