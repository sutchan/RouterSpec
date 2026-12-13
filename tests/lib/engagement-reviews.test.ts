// Filename: tests/lib/engagement-reviews.test.ts
// Version: v0.13.56

import {
  appendReviewState,
  emptyLikesState,
  emptyReviewsState,
  mergeEngagement,
  normalizeReviewsState,
  removeReviewState,
  summarizeReviews,
} from '@/lib/engagement/state';
import { MAX_REVIEWS_PER_ROUTER } from '@/lib/engagement/types';
import { HASH_A, HASH_B, NOW, ROUTER_ID, review } from './engagement-state-fixtures';

describe('engagement reviews state', () => {
  it('评价按 createdAt 倒序，并清理无效评价与失效 reviewer 映射', () => {
    const state = normalizeReviewsState(
      {
        reviews: [
          review('new', 4, '2026-12-10T01:00:00.000Z'),
          { ...review('bad-router'), routerId: 'other' },
          { ...review('bad-rating'), rating: 9 },
          review('old', 5, '2026-12-09T01:00:00.000Z'),
        ],
        reviewers: {
          [HASH_A]: 'new',
          [HASH_B]: 'missing',
          invalid: 'new',
        },
      },
      ROUTER_ID,
    );

    expect(state.reviews.map((item) => item.id)).toEqual(['new', 'old']);
    expect(state.reviewers).toEqual({ [HASH_A]: 'new' });
  });

  it('首次发布成功，同一访客重复发布被拒绝', () => {
    const state = emptyReviewsState(ROUTER_ID);
    const first = appendReviewState(state, review('first'), HASH_A, NOW);

    expect(first.changed).toBe(true);
    expect(first.state.reviews[0].id).toBe('first');
    expect(first.state.reviewers[HASH_A]).toBe('first');

    const duplicate = appendReviewState(first.state, review('second'), HASH_A, NOW);
    expect(duplicate.changed).toBe(false);
    expect(duplicate.alreadyReviewed).toBe(true);
  });

  it('超过 50 条时丢弃最旧评价并清理对应 reviewer', () => {
    const reviews = Array.from({ length: MAX_REVIEWS_PER_ROUTER }, (_, index) =>
      review(`r${index}`, 5, `2026-12-${String((index % 9) + 1).padStart(2, '0')}T00:00:00.000Z`),
    );
    const reviewers = Object.fromEntries(
      reviews.map((item, index) => [index.toString(16).padStart(32, '0'), item.id]),
    );
    const state = { ...emptyReviewsState(ROUTER_ID), reviews, reviewers };

    const result = appendReviewState(state, review('latest'), HASH_A, NOW);

    expect(result.state.reviews).toHaveLength(MAX_REVIEWS_PER_ROUTER);
    expect(result.state.reviews[0].id).toBe('latest');
    expect(result.state.reviews.some((item) => item.id === 'r49')).toBe(false);
    expect(result.state.reviewers['00000000000000000000000000000031']).toBeUndefined();
  });

  it('删除自己的评价；不存在的映射不产生写入', () => {
    const state = appendReviewState(
      emptyReviewsState(ROUTER_ID),
      review('mine'),
      HASH_A,
      NOW,
    ).state;
    const removed = removeReviewState(state, HASH_A, NOW);

    expect(removed.changed).toBe(true);
    expect(removed.state.reviews).toEqual([]);
    expect(removed.state.reviewers).toEqual({});

    const absent = removeReviewState(removed.state, HASH_B, NOW);
    expect(absent.changed).toBe(false);
  });
});

describe('engagement summaries', () => {
  it('平均分保留一位小数并返回访客自己的评价 ID', () => {
    const state = {
      ...emptyReviewsState(ROUTER_ID),
      reviews: [review('a', 5), review('b', 4), review('c', 4)],
      reviewers: { [HASH_A]: 'a' },
      updatedAt: NOW,
    };

    const summary = summarizeReviews(state, HASH_A);
    expect(summary.reviewCount).toBe(3);
    expect(summary.averageRating).toBe(4.3);
    expect(summary.viewerReviewId).toBe('a');
    expect(summarizeReviews(state).averageRating).toBe(4.3);
  });

  it('合并点赞与评价时使用较新的更新时间', () => {
    const likes = {
      ...emptyLikesState(ROUTER_ID),
      likedBy: { [HASH_A]: NOW, [HASH_B]: NOW },
      updatedAt: '2026-12-10T03:00:00.000Z',
    };
    const reviews = {
      ...emptyReviewsState(ROUTER_ID),
      reviews: [review('a', 5)],
      reviewers: { [HASH_A]: 'a' },
      updatedAt: NOW,
    };

    const merged = mergeEngagement(likes, reviews, HASH_A);
    expect(merged.likes).toBe(2);
    expect(merged.viewerLiked).toBe(true);
    expect(merged.viewerReviewId).toBe('a');
    expect(merged.updatedAt).toBe('2026-12-10T03:00:00.000Z');
    expect(mergeEngagement(likes, reviews).viewerLiked).toBe(false);
  });
});
