// Filename: tests/lib/router-images.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { getRouterImage } from '@/lib/router-images';

describe('getRouterImage', () => {
  it('按品牌返回离线主图，忽略兼容签名的冗余参数', () => {
    expect(getRouterImage('any-id', 'ASUS', 'any-model')).toBe('/images/routers/asus.svg');
    expect(getRouterImage('any-id', 'unknown', 'any-model')).toBe(
      '/images/placeholder-router.svg',
    );
  });
});
