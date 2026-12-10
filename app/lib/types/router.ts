// Filename: lib/types/router.ts
// Version: v0.13.29

export type WifiStandard = 'WiFi 7' | 'WiFi 6E' | 'WiFi 6' | 'WiFi 5' | '无';

export type RouterStatus = 'active' | 'discontinued';

export type PortType = 'WAN' | 'LAN' | 'WAN/LAN' | 'USB' | 'SFP' | 'Console';

export interface PortSpec {
  count: number;
  speed: string; // '10G' | '2.5G' | '1G' | '3.0'(USB) 等，未知为 ''
  type: PortType;
}

export interface RouterSpec {
  id: string;
  brand: string;
  brand_zh: string;
  model: string;
  name: string;
  price_range: string;
  release_date: string;
  release_year: number;
  wifi_standard: WifiStandard;
  cpu: string;
  ram: string;
  ram_mb?: number;
  flash: string;
  wireless_speed: string;
  wireless_speed_mbps?: number;
  ports: string;
  port_specs?: PortSpec[];
  features: string[];
  chipset: string;
  antennas: string;
  antennas_count?: number;
  protocols: string[];
  dimensions: string;
  dimensions_mm?: [number, number, number];
  weight: string;
  weight_g?: number;
  image: string;
  description: string;
  product_url: string;
  status: RouterStatus;
}

export interface Review {
  id: string;
  routerId: string;
  rating: number;
  comment: string;
  userName: string;
  date: string;
  /** 服务端写入时间，用于同一天评价的稳定排序；旧本地评价可缺省 */
  createdAt?: string;
}

export type SortOption = 'date' | 'price' | 'model';
export type SortOrder = 'asc' | 'desc';
export type { Locale } from '@/lib/i18n/config';
