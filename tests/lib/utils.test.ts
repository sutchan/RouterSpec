// Filename: tests/lib/utils.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('合并条件类名并消解 Tailwind 冲突', () => {
    expect(cn('px-2', false && 'px-4', 'text-sm', ['font-bold'])).toBe(
      'px-2 text-sm font-bold',
    );
    expect(cn('p-2', 'p-4')).toBe('p-4');
  });
});
