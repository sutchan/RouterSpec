// Filename: tests/lib/router-name.test.ts
// Version: v0.13.55

import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import type { RouterSpec } from '@/lib/types/router';

const base: Pick<RouterSpec, 'brand' | 'brand_zh' | 'model' | 'wifi_standard' | 'features'> = {
  brand: 'TP-Link',
  brand_zh: '普联',
  model: 'Deco BE75',
  wifi_standard: 'WiFi 7',
  features: ['Deco Mesh', 'Tri-Band'],
};

const item = (overrides: Partial<typeof base>): typeof base => ({ ...base, ...overrides });

describe('getRouterDisplayName', () => {
  it('中文环境使用中文品牌名并保留型号', () => {
    expect(getRouterDisplayName(base, 'zh')).toBe('普联 Deco BE75');
    expect(getRouterDisplayName(base, 'zh-Hant')).toBe('普联 Deco BE75');
  });

  it('英文环境保留品牌原文', () => {
    expect(getRouterDisplayName(base, 'en')).toBe('TP-Link Deco BE75');
  });

  it('中文品牌缺失时回退到英文品牌', () => {
    expect(getRouterDisplayName(item({ brand_zh: '' }), 'zh')).toBe('TP-Link Deco BE75');
  });
});

describe('getRouterDescriptor', () => {
  it('三频 WiFi 7 Mesh 产品', () => {
    expect(getRouterDescriptor(base, 'zh')).toBe('三频 WiFi 7 Mesh 路由器');
  });

  it('繁中环境使用繁体频段词', () => {
    expect(getRouterDescriptor(base, 'zh-Hant')).toBe('三頻 WiFi 7 Mesh 路由器');
  });

  it('双频游戏路由器', () => {
    expect(
      getRouterDescriptor(
        item({ model: 'RT-BE86U', features: ['Dual-Band', 'Gaming', 'Game Acceleration'] }),
        'zh',
      ),
    ).toBe('双频 WiFi 7 游戏路由器');
  });

  it('无线 AP 不被误判为 Mesh 路由器', () => {
    expect(
      getRouterDescriptor(
        item({
          brand: 'Ubiquiti',
          brand_zh: '优倍快',
          model: 'U7 Pro Max',
          features: ['UniFi', 'PoE+', 'Tri-band'],
        }),
        'zh',
      ),
    ).toBe('三频 WiFi 7 无线 AP');
  });

  it('只有蓝牙 Mesh 的机型不标记为 Mesh 路由器', () => {
    expect(
      getRouterDescriptor(
        item({ model: 'Archer BE550', features: ['Bluetooth Mesh', '2.5G Port'] }),
        'zh',
      ),
    ).toBe('WiFi 7 路由器');
  });

  it('普通路由器的 EasyMesh 兼容能力不等于 Mesh 产品', () => {
    expect(
      getRouterDescriptor(
        item({ model: 'Archer BE550', features: ['EasyMesh', 'OneMesh', 'Tri-Band'] }),
        'zh',
      ),
    ).toBe('三频 WiFi 7 路由器');
  });

  it('无无线的安全网关', () => {
    expect(
      getRouterDescriptor(
        item({
          brand: 'Firewalla',
          brand_zh: 'Firewalla',
          model: 'Gold SE',
          wifi_standard: '无',
          features: ['Firewall', 'IDS/IPS', 'VPN'],
        }),
        'zh',
      ),
    ).toBe('安全网关');
  });

  it('无无线的企业路由器', () => {
    expect(
      getRouterDescriptor(
        item({
          brand: 'MikroTik',
          brand_zh: 'MikroTik',
          model: 'RB5009',
          wifi_standard: '无',
          features: ['RouterOS', 'Container Support', 'USB 3.0'],
        }),
        'zh',
      ),
    ).toBe('企业路由器');
  });

  it('非 Mesh 非游戏机型只输出频段、标准与路由器', () => {
    expect(
      getRouterDescriptor(
        item({ model: 'Archer BE550', features: ['Dual-Band', '2.5G Port'] }),
        'zh',
      ),
    ).toBe('双频 WiFi 7 路由器');
  });
});
