import { describe, it, expect } from 'vitest';
import {
  validateReviewInput,
  sanitizeInput,
  sanitizeUserName,
  isValidRouterId,
  isValidRating,
  VALIDATION_RULES
} from '@/lib/validation';

describe('Validation Functions', () => {
  describe('validateReviewInput', () => {
    it('should pass with valid input', () => {
      const input = {
        comment: 'Great router!',
        userName: 'John',
        rating: 5,
        routerId: 'tp-link-archer-be900'
      };
      
      const errors = validateReviewInput(input);
      expect(errors).toHaveLength(0);
    });

    it('should fail with empty comment', () => {
      const input = {
        comment: '',
        userName: 'John',
        rating: 5,
        routerId: 'tp-link-archer-be900'
      };
      
      const errors = validateReviewInput(input);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors.some(e => e.field === 'comment')).toBe(true);
    });

    it('should fail with empty username', () => {
      const input = {
        comment: 'Great router!',
        userName: '',
        rating: 5,
        routerId: 'tp-link-archer-be900'
      };
      
      const errors = validateReviewInput(input);
      expect(errors.some(e => e.field === 'userName')).toBe(true);
    });

    it('should fail with username too short', () => {
      const input = {
        comment: 'Great router!',
        userName: 'A',
        rating: 5,
        routerId: 'tp-link-archer-be900'
      };
      
      const errors = validateReviewInput(input);
      expect(errors.some(e => e.field === 'userName')).toBe(true);
    });

    it('should fail with invalid rating', () => {
      const input = {
        comment: 'Great router!',
        userName: 'John',
        rating: 6,
        routerId: 'tp-link-archer-be900'
      };
      
      const errors = validateReviewInput(input);
      expect(errors.some(e => e.field === 'rating')).toBe(true);
    });

    it('should fail with empty routerId', () => {
      const input = {
        comment: 'Great router!',
        userName: 'John',
        rating: 5,
        routerId: ''
      };
      
      const errors = validateReviewInput(input);
      expect(errors.some(e => e.field === 'routerId')).toBe(true);
    });

    it('should fail with comment exceeding max length', () => {
      const input = {
        comment: 'A'.repeat(VALIDATION_RULES.COMMENT_MAX_LENGTH + 1),
        userName: 'John',
        rating: 5,
        routerId: 'tp-link-archer-be900'
      };
      
      const errors = validateReviewInput(input);
      expect(errors.some(e => e.field === 'comment')).toBe(true);
    });
  });

  describe('sanitizeInput', () => {
    it('should trim whitespace', () => {
      const input = '  Hello World  ';
      const result = sanitizeInput(input);
      expect(result).toBe('Hello World');
    });

    it('should remove < and > characters', () => {
      const input = 'Hello <script>alert("XSS")</script>';
      const result = sanitizeInput(input);
      expect(result).not.toContain('<');
      expect(result).not.toContain('>');
    });

    it('should limit length to COMMENT_MAX_LENGTH', () => {
      const input = 'A'.repeat(VALIDATION_RULES.COMMENT_MAX_LENGTH + 100);
      const result = sanitizeInput(input);
      expect(result.length).toBeLessThanOrEqual(VALIDATION_RULES.COMMENT_MAX_LENGTH);
    });
  });

  describe('sanitizeUserName', () => {
    it('should trim whitespace', () => {
      const input = '  John  ';
      const result = sanitizeUserName(input);
      expect(result).toBe('John');
    });

    it('should remove < and > characters', () => {
      const input = '<script>alert("XSS")</script>';
      const result = sanitizeUserName(input);
      expect(result).not.toContain('<');
      expect(result).not.toContain('>');
    });

    it('should limit length to USERNAME_MAX_LENGTH', () => {
      const input = 'A'.repeat(VALIDATION_RULES.USERNAME_MAX_LENGTH + 50);
      const result = sanitizeUserName(input);
      expect(result.length).toBeLessThanOrEqual(VALIDATION_RULES.USERNAME_MAX_LENGTH);
    });
  });

  describe('isValidRouterId', () => {
    it('should return true for valid router IDs', () => {
      expect(isValidRouterId('tp-link-archer-be900')).toBe(true);
      expect(isValidRouterId('asus-rt-ax86u')).toBe(true);
      expect(isValidRouterId('netgear-r7000')).toBe(true);
    });

    it('should return false for empty string', () => {
      expect(isValidRouterId('')).toBe(false);
    });

    it('should return false for invalid characters', () => {
      expect(isValidRouterId('router with spaces')).toBe(false);
      expect(isValidRouterId('router<script>')).toBe(false);
    });
  });

  describe('isValidRating', () => {
    it('should return true for valid ratings (1-5)', () => {
      for (let i = 1; i <= 5; i++) {
        expect(isValidRating(i)).toBe(true);
      }
    });

    it('should return false for invalid ratings', () => {
      expect(isValidRating(0)).toBe(false);
      expect(isValidRating(6)).toBe(false);
      expect(isValidRating(-1)).toBe(false);
      expect(isValidRating(3.5)).toBe(false);
    });
  });
});
