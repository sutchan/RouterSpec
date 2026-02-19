// Filename: lib/data.ts
// Version: v0.3.1

export interface RouterSpec {
  id: string;
  brand: string;
  model: string;
  image: string;
  price_range: string; // e.g., "$100-$150" or "¥500-¥800"
  release_date: string;
  release_year: number;
  wifi_standard: 'WiFi 7' | 'WiFi 6E' | 'WiFi 6' | 'WiFi 5';
  cpu: string;
  ram: string;
  flash: string;
  wireless_speed: string; // e.g., "AX3000 (574+2402 Mbps)"
  ports: string; // e.g., "1x 2.5G WAN, 4x 1G LAN"
  features: string[];
  chipset: string;
  antennas: string;
  protocols: string[];
  dimensions: string;
  weight: string;
}

export const routers: RouterSpec[] = [
  {
    id: 'asus-rt-ax86u-pro',
    brand: 'ASUS',
    model: 'RT-AX86U Pro',
    image: '/routers/asus-rt-ax86u-pro.jpg',
    price_range: '¥1200-¥1500',
    release_date: '2022',
    release_year: 2022,
    wifi_standard: 'WiFi 6',
    cpu: 'Broadcom BCM4912 (4-core 2.0GHz)',
    ram: '1GB DDR4',
    flash: '256MB',
    wireless_speed: 'AX5700 (861+4804 Mbps)',
    ports: '1x 2.5G WAN/LAN, 1x 1G WAN, 4x 1G LAN',
    features: ['AiMesh', 'Gaming Port', 'Mobile Game Mode'],
    chipset: 'Broadcom',
    antennas: '3x External, 1x Internal',
    protocols: ['IPv6', 'WPA3', 'IPTV'],
    dimensions: '242 x 100 x 325 mm',
    weight: '814.5 g'
  },
  {
    id: 'tp-link-archer-be800',
    brand: 'TP-Link',
    model: 'Archer BE800',
    image: '/routers/tp-link-archer-be800.jpg',
    price_range: '¥3000-¥4000',
    release_date: '2023',
    release_year: 2023,
    wifi_standard: 'WiFi 7',
    cpu: 'Qualcomm (4-core 2.2GHz)',
    ram: '2GB',
    flash: '512MB',
    wireless_speed: 'BE19000 (1376+5760+11520 Mbps)',
    ports: '2x 10G WAN/LAN, 4x 2.5G LAN',
    features: ['EasyMesh', 'HomeShield', 'LED Display'],
    chipset: 'Qualcomm',
    antennas: '8x Internal',
    protocols: ['IPv6', 'WPA3', 'EasyMesh'],
    dimensions: '96 × 302 × 262.5 mm',
    weight: '1.8 kg'
  },
  {
    id: 'netgear-rax120',
    brand: 'Netgear',
    model: 'Nighthawk RAX120',
    image: '/routers/netgear-rax120.jpg',
    price_range: '¥2000-¥2500',
    release_date: '2019',
    release_year: 2019,
    wifi_standard: 'WiFi 6',
    cpu: 'Qualcomm IPQ8074 (4-core 2.2GHz)',
    ram: '1GB',
    flash: '512MB',
    wireless_speed: 'AX6000 (1200+4800 Mbps)',
    ports: '1x 5G/2.5G/1G Multi-Gig, 1x 1G WAN, 4x 1G LAN',
    features: ['Netgear Armor', 'Smart Parental Controls'],
    chipset: 'Qualcomm',
    antennas: '8x Internal (Wing Design)',
    protocols: ['IPv6', 'WPA3'],
    dimensions: '310 x 70 x 28.50 mm',
    weight: '1364 g'
  },
  {
    id: 'xiaomi-ax9000',
    brand: 'Xiaomi',
    model: 'Mi Router AX9000',
    image: '/routers/xiaomi-ax9000.jpg',
    price_range: '¥999-¥1299',
    release_date: '2021',
    release_year: 2021,
    wifi_standard: 'WiFi 6',
    cpu: 'Qualcomm IPQ8072 (4-core 2.2GHz) + NPU (2-core 1.7GHz)',
    ram: '1GB',
    flash: '256MB',
    wireless_speed: 'AX9000 (1148+2402+4804 Mbps)',
    ports: '1x 2.5G WAN/LAN, 1x 1G WAN/LAN, 3x 1G LAN',
    features: ['Mesh', 'Gaming Band', 'Active Cooling'],
    chipset: 'Qualcomm',
    antennas: '12x External High Gain',
    protocols: ['IPv6', 'WPA3', 'Mesh'],
    dimensions: '270 × 270 × 174 mm',
    weight: '2.05 kg'
  },
  {
    id: 'ubiquiti-udm-pro',
    brand: 'Ubiquiti',
    model: 'Dream Machine Pro',
    image: '/routers/ubiquiti-udm-pro.jpg',
    price_range: '¥2800-¥3200',
    release_date: '2020',
    release_year: 2020,
    wifi_standard: 'WiFi 5', // It's a gateway, usually paired with APs, but for simplicity
    cpu: 'Quad ARM Cortex-A57 Core at 1.7 GHz',
    ram: '4GB DDR4',
    flash: '16GB eMMC',
    wireless_speed: 'N/A (Gateway only)',
    ports: '1x 10G SFP+ WAN, 1x 1G WAN, 8x 1G LAN, 1x 10G SFP+ LAN',
    features: ['UniFi OS', 'IPS/IDS', 'NVR'],
    chipset: 'Annapurna Labs',
    antennas: 'N/A',
    protocols: ['IPv6', 'VLAN', 'VPN'],
    dimensions: '442.4 x 43.7 x 285.6 mm',
    weight: '3.90 kg'
  },
  {
    id: 'mikrotik-rb5009',
    brand: 'MikroTik',
    model: 'RB5009UG+S+IN',
    image: '/routers/mikrotik-rb5009.jpg',
    price_range: '¥1500-¥1800',
    release_date: '2021',
    release_year: 2021,
    wifi_standard: 'WiFi 5', // Wired router
    cpu: 'Marvell Armada 88F7040 (4-core 1.4GHz)',
    ram: '1GB DDR4',
    flash: '1GB NAND',
    wireless_speed: 'N/A (Wired)',
    ports: '1x 2.5G, 7x 1G, 1x 10G SFP+',
    features: ['RouterOS', 'Container Support', 'USB 3.0'],
    chipset: 'Marvell',
    antennas: 'N/A',
    protocols: ['IPv6', 'MPLS', 'BGP', 'OSPF'],
    dimensions: '220 x 125 x 22 mm',
    weight: '0.9 kg'
  }
];

export const brands = Array.from(new Set(routers.map(r => r.brand)));
export const wifiStandards = Array.from(new Set(routers.map(r => r.wifi_standard)));
