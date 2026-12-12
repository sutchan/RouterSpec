// Filename: tests/lib/router-query.test.ts
// Version: v0.13.55

import {
  DEFAULT_QUERY,
  clampPage,
  filterSummaries,
  paginate,
  sortSummaries,
} from '@/lib/router-query';
import type { RouterSummary } from '@/lib/types/router-summary';

const base: RouterSummary = {
  id: 'a',
  brand: 'ASUS',
  brand_zh: '华硕',
  model: 'RT-1',
  name: '旗舰路由器',
  price_range: '¥300-500',
  release_date: '2024-01',
  wifi_standard: 'WiFi 7',
  wireless_speed: 'BE10000',
  cpu: 'Broadcom',
  ram: '1GB',
  flash: '256MB',
  ports: '4',
  features: ['2.5G'],
  status: 'active',
};

const item = (overrides: Partial<RouterSummary>): RouterSummary => ({ ...base, ...overrides });
const items = [
  item({ id: 'a', model: 'A', price_range: '¥300-500', release_date: '2024-01' }),
  item({
    id: 'b',
    model: 'B',
    brand: 'Xiaomi',
    brand_zh: '小米',
    price_range: '¥100-200',
    release_date: '2025-06',
    wifi_standard: 'WiFi 6',
  }),
  item({ id: 'c', model: 'C', price_range: '¥900', release_date: '2023-03' }),
];

describe('filterSummaries', () => {
  it('空搜索词不过滤', () => {
    expect(filterSummaries(items, DEFAULT_QUERY)).toHaveLength(3);
  });

  it('支持名称、型号与中英文品牌搜索', () => {
    expect(filterSummaries(items, { ...DEFAULT_QUERY, search: '旗舰' })[0].id).toBe('a');
    expect(filterSummaries(items, { ...DEFAULT_QUERY, search: ' b ' })[0].id).toBe('b');
    expect(filterSummaries(items, { ...DEFAULT_QUERY, search: '小米' })[0].id).toBe('b');
    expect(filterSummaries(items, { ...DEFAULT_QUERY, search: 'asus' })).toHaveLength(2);
  });

  it('支持端口、功能标签与无线速率搜索', () => {
    const portItems = [
      item({ id: 'x', ports: '1×10G，2×2.5G', features: ['Mesh'] }),
      item({ id: 'y', ports: '4×1G', features: [], wireless_speed: 'AX3000' }),
    ];
    expect(filterSummaries(portItems, { ...DEFAULT_QUERY, search: '2.5G' })[0].id).toBe('x');
    expect(filterSummaries(portItems, { ...DEFAULT_QUERY, search: 'mesh' })[0].id).toBe('x');
    expect(filterSummaries(portItems, { ...DEFAULT_QUERY, search: 'ax3000' })[0].id).toBe('y');
  });

  it('支持中文产品定位搜索', () => {
    const localized = [
      item({
        id: 'mesh',
        brand: 'TP-Link',
        brand_zh: '普联',
        model: 'Deco BE75',
        features: ['Tri-Band', 'Deco Mesh'],
      }),
      item({
        id: 'gateway',
        model: 'RB5009',
        wifi_standard: '无',
        features: ['RouterOS', 'Firewall'],
      }),
    ];
    expect(filterSummaries(localized, { ...DEFAULT_QUERY, search: '三频' })[0].id).toBe('mesh');
    expect(filterSummaries(localized, { ...DEFAULT_QUERY, search: '安全网关' })[0].id).toBe(
      'gateway',
    );
  });

  it('按品牌与 WiFi 标准组合筛选', () => {
    expect(filterSummaries(items, { ...DEFAULT_QUERY, brand: 'Xiaomi' })).toHaveLength(1);
    expect(filterSummaries(items, { ...DEFAULT_QUERY, standard: 'WiFi 7' })).toHaveLength(2);
    expect(
      filterSummaries(items, { ...DEFAULT_QUERY, brand: 'Xiaomi', standard: 'WiFi 7' }),
    ).toHaveLength(0);
  });
});

describe('sortSummaries', () => {
  it('按日期与价格排序，支持升降序', () => {
    expect(sortSummaries(items, 'date', 'asc').map((r) => r.id)).toEqual(['c', 'a', 'b']);
    expect(sortSummaries(items, 'price', 'asc').map((r) => r.id)).toEqual(['b', 'a', 'c']);
    expect(sortSummaries(items, 'model', 'desc').map((r) => r.id)).toEqual(['c', 'b', 'a']);
  });

  it('不修改原数组', () => {
    const snapshot = items.map((r) => r.id);
    sortSummaries(items, 'price', 'desc');
    expect(items.map((r) => r.id)).toEqual(snapshot);
  });

  it('相同排序键保持原顺序，非法日期按 0 处理', () => {
    const tied = [
      item({ id: 'a', release_date: '' }),
      item({ id: 'b', release_date: '' }),
      item({ id: 'c', release_date: '2024-01' }),
    ];
    expect(sortSummaries(tied, 'date', 'desc').map((r) => r.id)).toEqual(['c', 'a', 'b']);
  });
});

describe('clampPage 与 paginate', () => {
  it('页码钳制在 1..totalPages', () => {
    expect(clampPage(0, 5)).toBe(1);
    expect(clampPage(-3, 5)).toBe(1);
    expect(clampPage(99, 5)).toBe(5);
    expect(clampPage(Number.NaN, 5)).toBe(1);
    expect(clampPage(3, 0)).toBe(1);
  });

  it('越界页码自动回退到最后一页，不再产生空白列表', () => {
    expect(paginate(items, 99, 2).map((r) => r.id)).toEqual(['c']);
    expect(paginate(items, 1, 2)).toHaveLength(2);
  });
});
