// Filename: lib/types/router.ts
// Version: v0.13.11

export type WifiStandard = 'WiFi 7' | 'WiFi 6E' | 'WiFi 6' | 'WiFi 5' | '无';

export type RouterStatus = 'active' | 'discontinued';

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
  flash: string;
  wireless_speed: string;
  ports: string;
  features: string[];
  chipset: string;
  antennas: string;
  protocols: string[];
  dimensions: string;
  weight: string;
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
}

export type SortOption = 'date' | 'price' | 'model';
export type SortOrder = 'asc' | 'desc';
export type Locale = 'en' | 'zh-CN';
