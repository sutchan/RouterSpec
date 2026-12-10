// Filename: tests/lib/router-images.test.ts
// Version: v0.13.46

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { routers } from '@/lib/data';
import { getRouterImage, hasRouterImage, isBrandLogoFallback } from '@/lib/router-images';

describe('getRouterImage', () => {
  it('未命中映射时返回品牌 Logo', () => {
    expect(getRouterImage('any-id', 'ASUS')).toBe('/images/brands/asus.webp');
    expect(getRouterImage('any-id', 'TP-Link')).toBe('/images/brands/tp-link.webp');
    expect(getRouterImage('any-id', 'unknown')).toBe('/images/placeholder-router.svg');
  });

  it('命中映射时返回官网 Blob 机型图', () => {
    expect(getRouterImage('asus-rt-ax86u-pro', 'ASUS')).toBe(
      'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax86u-pro.webp',
    );
    expect(hasRouterImage('asus-rt-ax86u-pro')).toBe(true);
  });

  it('仅缺真实机型图且存在品牌 Logo 时标记为 Logo 回退', () => {
    expect(isBrandLogoFallback('any-id', 'ASUS')).toBe(true);
    expect(isBrandLogoFallback('asus-rt-ax86u-pro', 'ASUS')).toBe(false);
    expect(isBrandLogoFallback('any-id', 'unknown')).toBe(false);
  });

  it('未命中映射时回退品牌 Logo，不读取外部 URL', () => {
    expect(getRouterImage('any-id', 'ASUS')).toBe('/images/brands/asus.webp');
    expect(hasRouterImage('any-id')).toBe(false);
  });

  it('所有缺图机型都回退到存在的品牌 Logo', () => {
    const missing = routers.filter((router) => !hasRouterImage(router.id));
    expect(missing.length).toBeGreaterThan(0);

    for (const router of missing) {
      const fallback = getRouterImage(router.id, router.brand);
      expect(fallback).toMatch(/^\/images\/brands\/[a-z0-9-]+\.webp$/);
      expect(existsSync(join(process.cwd(), 'public', fallback))).toBe(true);
    }
  });

  it('v0.13.42 新增机型命中真实图映射', () => {
    for (const id of [
      'netgear-nighthawk-rs700',
      'linksys-hydra-pro-6e',
      'xiaomi-mi-router-ac2100',
      'redmi-redmi-router-ac2100',
      'honor-router-xd30',
      'ruijie-rg-ew3000gx-pro',
    ]) {
      expect(hasRouterImage(id)).toBe(true);
      expect(getRouterImage(id, 'unknown')).toContain(`/routers/${id}.webp`);
    }
  });
});
