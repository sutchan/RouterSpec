// Filename: scripts/apply-router-patch.mjs
// Version: v0.13.43

// 一次性数据补丁：修正已核实的参数错误、删除无法确认的虚构型号，并补录 2020-2026 主流零售机型。
// 生成后的 data/routers.json 与 public/data/routers.index.json 会由 CI 同一次提交落库。
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import patch from './router-patch-data.mjs';

const root = resolve(import.meta.dirname, '..');
const dataPath = resolve(root, 'data/routers.json');
const routers = JSON.parse(readFileSync(dataPath, 'utf8'));
if (!Array.isArray(routers)) throw new Error('routers.json 必须是数组');

const BRAND_ZH = {
  ASUS: '华硕',
  'TP-Link': '普联',
  Xiaomi: '小米',
  Redmi: '红米',
  Huawei: '华为',
  Honor: '荣耀',
  ZTE: '中兴',
  H3C: '新华三',
  Ruijie: '锐捷',
  Tenda: '腾达',
  Linksys: '领势',
  Netgear: '网件',
  Mercusys: '水星',
  'D-Link': '友讯',
  Ubiquiti: '优比快',
  MikroTik: '米克网',
  Synology: '群晖',
  'Google Nest': '谷歌 Nest',
  'Amazon eero': '亚马逊 eero',
  Cudy: 'Cudy',
  Acer: '宏碁',
  Keenetic: 'Keenetic',
};

const REQUIRED = [
  'id', 'brand', 'brand_zh', 'model', 'name', 'price_range', 'release_date', 'release_year',
  'wifi_standard', 'cpu', 'ram', 'flash', 'wireless_speed', 'ports', 'features', 'chipset',
  'antennas', 'protocols', 'dimensions', 'weight', 'image', 'description', 'product_url', 'status',
];

function memoryMb(value) {
  const gb = String(value).match(/(\d+(?:\.\d+)?)\s*GB/i);
  if (gb) return Math.round(Number(gb[1]) * 1024);
  const mb = String(value).match(/(\d+(?:\.\d+)?)\s*MB/i);
  return mb ? Math.round(Number(mb[1])) : undefined;
}

function normalize(input) {
  const router = { ...input };
  router.brand_zh ??= BRAND_ZH[router.brand] ?? router.brand;
  router.name = `${router.brand} ${router.model}`;
  router.release_year = parseInt(String(router.release_date), 10);
  router.price_range ??= '暂无报价';
  router.cpu ??= '官方未公布';
  router.ram ??= '官方未公布';
  router.flash ??= '官方未公布';
  router.ports ??= '官方未公布';
  router.features ??= ['Mesh', 'WPA3'];
  router.chipset = router.cpu.split(/[ (]/)[0] || '官方未公布';
  router.antennas ??= '官方未公布';
  router.protocols ??= ['IPv6', 'WPA3'];
  router.dimensions ??= '官方未公布';
  router.weight ??= '官方未公布';
  router.image ??= '/images/placeholder-router.svg';
  router.product_url ??= 'https://router.appti.cn/';
  router.status ??= 'active';
  const ramMb = memoryMb(router.ram);
  if (ramMb === undefined) delete router.ram_mb;
  else router.ram_mb = ramMb;
  const speed = String(router.wireless_speed).match(/^(?:BE|AX|AC)(\d+)/i);
  if (speed) router.wireless_speed_mbps = Number(speed[1]);
  const antennaCount = String(router.antennas).match(/(\d+)x/i);
  if (antennaCount) router.antennas_count = Number(antennaCount[1]);
  else delete router.antennas_count;
  const cpuNote = router.cpu === '官方未公布' ? '' : `，搭载 ${router.cpu}`;
  router.description = `${router.name} 是 ${router.brand_zh} 推出的 ${router.wifi_standard} 路由器，发布于 ${router.release_date}。无线速率 ${router.wireless_speed}，${router.ports}${cpuNote}。`;
  return router;
}

const changedIds = new Set();
const removeSet = new Set(patch.remove ?? []);
let result = routers.filter((router) => !removeSet.has(router.id));
const byId = new Map(result.map((router) => [router.id, router]));
for (const missing of removeSet) {
  if (!routers.some((router) => router.id === missing)) throw new Error(`待删除型号不存在: ${missing}`);
}

for (const fix of patch.fixes ?? []) {
  const current = byId.get(fix.id);
  if (!current) throw new Error(`待修正型号不存在: ${fix.id}`);
  delete current.port_specs;
  delete current.dimensions_mm;
  delete current.weight_g;
  Object.assign(current, fix.fields, normalize({ ...current, ...fix.fields }));
  changedIds.add(fix.id);
}

const existingIds = new Set(result.map((router) => router.id));
for (const addition of patch.additions ?? []) {
  if (existingIds.has(addition.id)) throw new Error(`新增型号 id 重复: ${addition.id}`);
  result.push(normalize(addition));
  changedIds.add(addition.id);
}

const ids = new Set();
const models = new Map();
for (const router of result) {
  for (const field of REQUIRED) {
    if (router[field] === undefined || router[field] === null || router[field] === '') {
      throw new Error(`${router.id} 缺少字段 ${field}`);
    }
  }
  if (ids.has(router.id)) throw new Error(`重复 id: ${router.id}`);
  ids.add(router.id);
  const key = `${router.brand}|${router.model}`.toLowerCase();
  if (models.has(key)) throw new Error(`重复品牌型号: ${key} -> ${models.get(key)}, ${router.id}`);
  models.set(key, router.id);
  if (router.release_year < 1990 || router.release_year > 2027) throw new Error(`发布年份异常: ${router.id}`);
  if (!changedIds.has(router.id)) continue;
  const speedPrefix = String(router.wireless_speed).match(/^(BE|AX|AC)/)?.[1];
  const expected = router.wifi_standard === 'WiFi 7' ? 'BE' : router.wifi_standard === 'WiFi 6' || router.wifi_standard === 'WiFi 6E' ? 'AX' : router.wifi_standard === 'WiFi 5' ? 'AC' : null;
  if (expected && speedPrefix !== expected) throw new Error(`标准与速率不一致: ${router.id} ${router.wifi_standard} ${router.wireless_speed}`);
}

writeFileSync(dataPath, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
console.log(`应用补丁：删除 ${removeSet.size}，修正 ${(patch.fixes ?? []).length}，新增 ${(patch.additions ?? []).length}，当前 ${result.length} 款`);
