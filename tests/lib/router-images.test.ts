// Filename: tests/lib/router-images.test.ts
// Version: v0.13.28

import { getRouterImage, hasRouterImage } from '@/lib/router-images';

describe('getRouterImage', () => {
  it('按品牌返回离线主图，忽略兼容签名的冗余参数', () => {
    expect(getRouterImage('any-id', 'ASUS', 'any-model')).toBe('/images/routers/asus.svg');
    expect(getRouterImage('any-id', 'unknown', 'any-model')).toBe('/images/placeholder-router.svg');
  });

  it('命中映射时返回官网 Blob 机型图', () => {
    expect(getRouterImage('asus-rt-ax86u-pro', 'ASUS', 'RT-AX86U Pro')).toBe(
      'https://5go8qhoqypowgmzx.public.blob.vercel-storage.com/routers/asus-rt-ax86u-pro.webp',
    );
    expect(hasRouterImage('asus-rt-ax86u-pro')).toBe(true);
  });

  it('未命中映射或 URL 非 https 时回退品牌图', () => {
    expect(getRouterImage('any-id', 'ASUS', 'any-model')).toBe('/images/routers/asus.svg');
    expect(getRouterImage('any-id', 'ASUS', 'any-model', 'http://example.com/a.webp')).toBe(
      '/images/routers/asus.svg',
    );
    expect(hasRouterImage('any-id')).toBe(false);
  });
});
