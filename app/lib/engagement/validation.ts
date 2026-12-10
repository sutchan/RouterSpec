// Filename: app/lib/engagement/validation.ts
// Version: v0.13.48

import {
  MAX_REVIEW_COMMENT,
  MAX_REVIEW_USERNAME,
  MAX_VISITOR_ID_LENGTH,
  MIN_VISITOR_ID_LENGTH,
  type ReviewInput,
} from './types';

const VISITOR_ID_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;
const VISITOR_HASH_PATTERN = /^[a-f0-9]{24,64}$/;
const CONTROL_CHAR_PATTERN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u200b-\u200d\ufeff]/g;

export function isValidVisitorId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length >= MIN_VISITOR_ID_LENGTH &&
    value.length <= MAX_VISITOR_ID_LENGTH &&
    VISITOR_ID_PATTERN.test(value)
  );
}

export function isValidVisitorHash(value: unknown): value is string {
  return typeof value === 'string' && VISITOR_HASH_PATTERN.test(value);
}

export function isValidIsoTimestamp(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 40) return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp);
}

/** 清理控制字符和零宽字符，按 UTF-16 长度截断，并可选压缩连续空行 */
export function sanitizeUserText(value: unknown, maxLength: number, multiline = false): string {
  if (typeof value !== 'string') return '';

  let text = value.replace(/\r\n/g, '\n').replace(CONTROL_CHAR_PATTERN, '').trim();
  if (!multiline) text = text.replace(/\s*\n\s*/g, ' ');
  if (multiline) text = text.replace(/\n{4,}/g, '\n\n\n');

  return text.slice(0, maxLength);
}

export function parseReviewInput(value: unknown): ReviewInput | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  const input = value as Record<string, unknown>;
  const userName = sanitizeUserText(input.userName, MAX_REVIEW_USERNAME);
  const comment = sanitizeUserText(input.comment, MAX_REVIEW_COMMENT, true);
  const rating = input.rating;

  if (!userName || !comment) return null;
  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return null;
  }

  return { userName, rating, comment };
}

export function normalizeStoredReview(value: unknown, routerId: string) {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
  const review = value as Record<string, unknown>;

  if (typeof review.id !== 'string' || !review.id || review.id.length > 64) return null;
  if (review.routerId !== routerId) return null;
  if (typeof review.rating !== 'number' || !Number.isInteger(review.rating)) return null;
  if (review.rating < 1 || review.rating > 5) return null;
  if (typeof review.date !== 'string' || review.date.length !== 10) return null;

  const userName = sanitizeUserText(review.userName, MAX_REVIEW_USERNAME);
  const comment = sanitizeUserText(review.comment, MAX_REVIEW_COMMENT, true);
  if (!userName || !comment) return null;

  const createdAt = isValidIsoTimestamp(review.createdAt)
    ? (review.createdAt as string)
    : `${review.date}T00:00:00.000Z`;

  return {
    id: review.id,
    routerId,
    rating: review.rating,
    comment,
    userName,
    date: review.date,
    createdAt,
  };
}
