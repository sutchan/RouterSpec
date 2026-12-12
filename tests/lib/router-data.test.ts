// Filename: tests/lib/router-data.test.ts
// Version: v0.13.54

import routersData from '../../data/routers.json';

const routers = routersData;
const WIFI_STANDARDS = new Set(['WiFi 7', 'WiFi 6E', 'WiFi 6', 'WiFi 5', '无']);

function parseWirelessTotal(value: string): number | null {
  const match = value.match(/(?:BE|AX|AC)(\d{3,5})/i);
  return match ? Number(match[1]) : null;
}

function parseRamMb(value: string): number | null {
  const match = value.match(/([0-9.]+)\s*(GB|MB)/i);
  if (!match) return null;
  return Math.round(Number(match[1]) * (match[2].toUpperCase() === 'GB' ? 1024 : 1));
}

describe('机型数据完整性', () => {
  it('机型总数与品牌覆盖稳定', () => {
    expect(routers).toHaveLength(230);
    expect(new Set(routers.map((router) => router.brand)).size).toBe(54);
    expect(routers.filter((router) => router.release_year >= 2020)).toHaveLength(199);
  });

  it('ID 唯一且符合 slug 规范', () => {
    expect(new Set(routers.map((router) => router.id)).size).toBe(routers.length);
    for (const router of routers) {
      expect(router.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it('品牌与型号组合不重复', () => {
    const keys = routers.map((router) => `${router.brand}|${router.model}`.toLowerCase());
    expect(new Set(keys).size).toBe(routers.length);
  });

  it('端口文本与端口规格不包含占位符或空速率', () => {
    for (const router of routers) {
      expect(router.ports).not.toContain('...');
      for (const port of router.port_specs ?? []) {
        expect(port.count).toBeGreaterThan(0);
        expect(port.speed.length).toBeGreaterThan(0);
        expect(port.type.length).toBeGreaterThan(0);
      }
    }
  });

  it('品牌、型号、年份和标准字段完整有效', () => {
    for (const router of routers) {
      expect(router.brand.length).toBeGreaterThan(0);
      expect(router.brand_zh.length).toBeGreaterThan(0);
      expect(router.model.length).toBeGreaterThan(0);
      expect(router.name.toLowerCase()).toContain(router.brand.toLowerCase());
      expect(router.release_date.startsWith(String(router.release_year))).toBe(true);
      expect(router.release_year).toBeGreaterThanOrEqual(2015);
      expect(router.release_year).toBeLessThanOrEqual(2027);
      expect(WIFI_STANDARDS.has(router.wifi_standard)).toBe(true);
      expect(router.description.length).toBeGreaterThan(30);
    }
  });

  it('核心规格不使用占位符 N/A', () => {
    for (const router of routers) {
      for (const field of [router.cpu, router.ram, router.flash, router.wireless_speed]) {
        expect(field.length).toBeGreaterThan(0);
        expect(field).not.toBe('N/A');
      }
    }
  });

  it('无线速率、内存数值与展示文本一致', () => {
    for (const router of routers) {
      const total = parseWirelessTotal(router.wireless_speed);
      if (total) {
        expect(router.wireless_speed_mbps).toBeDefined();
        expect(Math.abs(router.wireless_speed_mbps! - total)).toBeLessThanOrEqual(50);
      }

      const ramMb = parseRamMb(router.ram);
      if (ramMb && router.ram_mb) {
        expect(Math.abs(router.ram_mb - ramMb)).toBeLessThanOrEqual(8);
      }
    }
  });

  it('产品链接与数值字段格式有效', () => {
    for (const router of routers) {
      expect(router.product_url).toMatch(/^https?:\/\//);
      expect(router.image).toMatch(/^\/images\/.+\.(svg|webp|png)$/);
      if (router.wifi_standard !== '无') {
        expect(router.wireless_speed_mbps).toBeGreaterThan(0);
      }
      if (router.dimensions_mm) {
        expect(router.dimensions_mm).toHaveLength(3);
        expect(router.dimensions_mm.every((value) => value > 0)).toBe(true);
      }
      if (router.weight_g) expect(router.weight_g).toBeGreaterThan(0);
    }
  });
});
