import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('Utility Functions', () => {
  describe('cn (className merger)', () => {
    it('should merge class names', () => {
      const result = cn('class1', 'class2');
      expect(result).toContain('class1');
      expect(result).toContain('class2');
    });

    it('should handle conditional classes', () => {
      const isActive = true;
      const result = cn('base-class', isActive && 'active-class');
      expect(result).toContain('base-class');
      expect(result).toContain('active-class');
    });

    it('should handle falsy values', () => {
      const result = cn('class1', false && 'class2', undefined && 'class3');
      expect(result).toBe('class1');
    });

    it('should merge tailwind classes correctly', () => {
      const result = cn('px-2 py-2', 'px-4');
      expect(result).toContain('px-4');
      expect(result).toContain('py-2');
    });
  });
});
