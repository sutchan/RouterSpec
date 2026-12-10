// Filename: tests/lib/engagement-validation.test.ts
// Version: v0.13.48

import {
  isValidIsoTimestamp,
  isValidVisitorHash,
  isValidVisitorId,
  normalizeStoredReview,
  parseReviewInput,
  sanitizeUserText,
} from '@/lib/engagement/validation';
import { MAX_REVIEW_USERNAME } from '@/lib/engagement/types';

const ROUTER_ID = 'test-router';
const NOW = '2026-12-10T02:00:00.000Z';

describe('visitor identity validation', () => {
  it('访客 ID 长度 16-64 且只允许 URL 安全字符', () => {
    expect(isValidVisitorId('a'.repeat(15))).toBe(false);
    expect(isValidVisitorId('a'.repeat(16))).toBe(true);
    expect(isValidVisitorId('a'.repeat(64))).toBe(true);
    expect(isValidVisitorId('a'.repeat(65))).toBe(false);
    expect(isValidVisitorId('valid_id-12345678')).toBe(true);
    expect(isValidVisitorId('invalid id 12345678')).toBe(false);
    expect(isValidVisitorId(null)).toBe(false);
    expect(isValidVisitorId(42)).toBe(false);
  });

  it('访客哈希必须是小写十六进制 24-64 位', () => {
    expect(isValidVisitorHash('a'.repeat(24))).toBe(true);
    expect(isValidVisitorHash('a'.repeat(64))).toBe(true);
    expect(isValidVisitorHash('a'.repeat(23))).toBe(false);
    expect(isValidVisitorHash('A'.repeat(32))).toBe(false);
    expect(isValidVisitorHash(undefined)).toBe(false);
  });

  it('ISO 时间戳校验', () => {
    expect(isValidIsoTimestamp(NOW)).toBe(true);
    expect(isValidIsoTimestamp('not-a-date')).toBe(false);
    expect(isValidIsoTimestamp(123)).toBe(false);
    expect(isValidIsoTimestamp('x'.repeat(41))).toBe(false);
  });
});

describe('sanitizeUserText', () => {
  it('移除控制字符和零宽字符并统一换行', () => {
    expect(sanitizeUserText('  a\u0000b\u200bc\r\nd  ', 50)).toBe('abc d');
    expect(sanitizeUserText('  a\u0000b\u200bc\r\nd  ', 50, true)).toBe('abc\nd');
  });

  it('多行文本压缩超过三行的连续空行，并截断到最大长度', () => {
    expect(sanitizeUserText('a\n\n\n\n\nb', 50, true)).toBe('a\n\n\nb');
    expect(sanitizeUserText('x'.repeat(60), MAX_REVIEW_USERNAME)).toHaveLength(MAX_REVIEW_USERNAME);
  });

  it('非字符串一律返回空字符串', () => {
    expect(sanitizeUserText(null, 50)).toBe('');
    expect(sanitizeUserText(42, 50)).toBe('');
  });
});

describe('parseReviewInput', () => {
  const valid = { userName: '  小林  ', rating: 5, comment: '  信号稳定，覆盖不错。  ' };

  it('清洗昵称和评论后返回合法输入', () => {
    expect(parseReviewInput(valid)).toEqual({
      userName: '小林',
      rating: 5,
      comment: '信号稳定，覆盖不错。',
    });
  });

  it('拒绝非法评分、空内容、非对象和越界内容', () => {
    expect(parseReviewInput({ ...valid, rating: 0 })).toBeNull();
    expect(parseReviewInput({ ...valid, rating: 6 })).toBeNull();
    expect(parseReviewInput({ ...valid, rating: 4.5 })).toBeNull();
    expect(parseReviewInput({ ...valid, userName: '   ' })).toBeNull();
    expect(parseReviewInput({ ...valid, comment: '\u200b' })).toBeNull();
    expect(parseReviewInput(null)).toBeNull();
    expect(parseReviewInput([])).toBeNull();
  });
});

describe('normalizeStoredReview', () => {
  it('合法评价补齐缺失的 createdAt', () => {
    expect(
      normalizeStoredReview(
        {
          id: 'review-1',
          routerId: ROUTER_ID,
          rating: 4,
          comment: '  不错  ',
          userName: '  阿杰  ',
          date: '2026-12-10',
        },
        ROUTER_ID,
      ),
    ).toEqual({
      id: 'review-1',
      routerId: ROUTER_ID,
      rating: 4,
      comment: '不错',
      userName: '阿杰',
      date: '2026-12-10',
      createdAt: '2026-12-10T00:00:00.000Z',
    });
  });

  it('拒绝错误机型、非法 ID/评分/日期和空内容', () => {
    const base = {
      id: 'review-1',
      routerId: ROUTER_ID,
      rating: 4,
      comment: '不错',
      userName: '阿杰',
      date: '2026-12-10',
    };
    expect(normalizeStoredReview({ ...base, routerId: 'other' }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview({ ...base, id: '' }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview({ ...base, id: 'x'.repeat(65) }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview({ ...base, rating: 9 }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview({ ...base, rating: 4.5 }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview({ ...base, date: '2026-12-1' }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview({ ...base, userName: ' ' }, ROUTER_ID)).toBeNull();
    expect(normalizeStoredReview(null, ROUTER_ID)).toBeNull();
  });
});
