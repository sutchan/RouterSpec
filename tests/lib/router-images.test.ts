// Filename: tests/lib/router-images.test.ts
// Version: v0.13.42

import { getRouterImage, hasRouterImage } from '@/lib/router-images';

describe('getRouterImage', () => {
  it('未命中映射时按品牌返回离线主图', () => {
    expect(getRouterImage('any-id', 'ASUS')).toBe('/images/routers/asus.svg');
    expect(getRouterImage('any-id', 'unknown')).toBe('/images/placeholder-router.svg');
  });

  it('命中映射时返回官网 Blob 机型图', () => {
    expect(getRouterImage('asus-rt-ax86u-pro', 'ASUS')).toBe(
      'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax86u-pro.webp',
    );
    expect(hasRouterImage('asus-rt-ax86u-pro')).toBe(true);
  });

  it('未命中映射时回退品牌图，不读取外部 URL', () => {
    expect(getRouterImage('any-id', 'ASUS')).toBe('/images/routers/asus.svg');
    expect(hasRouterImage('any-id')).toBe(false);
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
