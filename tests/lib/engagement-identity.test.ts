// Filename: tests/lib/engagement-identity.test.ts
// Version: v0.13.48

import { hashViewerId } from '@/lib/engagement/identity';

describe('hashViewerId', () => {
  it('生成稳定的 32 位十六进制哈希', () => {
    const first = hashViewerId('router-a', 'visitor-1234567890');
    const second = hashViewerId('router-a', 'visitor-1234567890');

    expect(first).toBe(second);
    expect(first).toMatch(/^[a-f0-9]{32}$/);
  });

  it('同一访客在不同机型下不可直接关联', () => {
    const viewer = 'visitor-1234567890';
    expect(hashViewerId('router-a', viewer)).not.toBe(hashViewerId('router-b', viewer));
  });
});
