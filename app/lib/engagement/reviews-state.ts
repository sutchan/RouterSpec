// Filename: app/lib/engagement/reviews-state.ts
// Version: v0.13.56

import type { Review } from '@/lib/types/router';
import {
  ENGAGEMENT_VERSION,
  MAX_REVIEWERS_PER_ROUTER,
  MAX_REVIEWS_PER_ROUTER,
  type ReviewListResponse,
  type RouterReviewsState,
} from './types';
import { isValidIsoTimestamp, isValidVisitorHash, normalizeStoredReview } from './validation';
import { asRecord, EPOCH } from './state-utils';

export function emptyReviewsState(routerId: string): RouterReviewsState {
  return {
    version: ENGAGEMENT_VERSION,
    routerId,
    reviews: [],
    reviewers: {},
    updatedAt: EPOCH,
  };
}

export function normalizeReviewsState(value: unknown, routerId: string): RouterReviewsState {
  type NormalizedReview = NonNullable<ReturnType<typeof normalizeStoredReview>>;
  const state = asRecord(value);
  const rawReviews = Array.isArray(state.reviews) ? state.reviews : [];
  const reviews = rawReviews
    .map((review) => normalizeStoredReview(review, routerId))
    .filter((review): review is NormalizedReview => review !== null)
    .sort((a, b) => {
      const left = a.createdAt ?? `${a.date}T00:00:00.000Z`;
      const right = b.createdAt ?? `${b.date}T00:00:00.000Z`;
      return right.localeCompare(left);
    })
    .slice(0, MAX_REVIEWS_PER_ROUTER);

  const activeReviewIds = new Set(reviews.map((review) => review.id));
  const source = asRecord(state.reviewers);
  const reviewers: Record<string, string> = {};
  let count = 0;

  for (const [hash, reviewId] of Object.entries(source)) {
    if (count >= MAX_REVIEWERS_PER_ROUTER) break;
    if (!isValidVisitorHash(hash) || typeof reviewId !== 'string') continue;
    if (!activeReviewIds.has(reviewId)) continue;
    reviewers[hash] = reviewId;
    count += 1;
  }

  return {
    version: ENGAGEMENT_VERSION,
    routerId,
    reviews,
    reviewers,
    updatedAt: isValidIsoTimestamp(state.updatedAt) ? state.updatedAt : EPOCH,
  };
}

export interface ReviewMutation {
  state: RouterReviewsState;
  changed: boolean;
  alreadyReviewed?: boolean;
}

export function appendReviewState(
  state: RouterReviewsState,
  review: Review,
  viewerHash: string,
  now: string,
): ReviewMutation {
  if (state.reviewers[viewerHash]) {
    return { state, changed: false, alreadyReviewed: true };
  }

  const reviews = [review, ...state.reviews].slice(0, MAX_REVIEWS_PER_ROUTER);
  const activeReviewIds = new Set(reviews.map((item) => item.id));
  const reviewers: Record<string, string> = {};

  for (const [hash, reviewId] of Object.entries(state.reviewers)) {
    if (activeReviewIds.has(reviewId)) reviewers[hash] = reviewId;
  }
  reviewers[viewerHash] = review.id;

  return {
    state: { ...state, reviews, reviewers, updatedAt: now },
    changed: true,
  };
}

export function removeReviewState(
  state: RouterReviewsState,
  viewerHash: string,
  now: string,
): ReviewMutation {
  const reviewId = state.reviewers[viewerHash];
  if (!reviewId) return { state, changed: false };

  return {
    state: {
      ...state,
      reviews: state.reviews.filter((review) => review.id !== reviewId),
      reviewers: Object.fromEntries(
        Object.entries(state.reviewers).filter(([hash]) => hash !== viewerHash),
      ),
      updatedAt: now,
    },
    changed: true,
  };
}

export function summarizeReviews(
  state: RouterReviewsState,
  viewerHash?: string,
): ReviewListResponse {
  const reviewCount = state.reviews.length;
  const averageRating =
    reviewCount === 0
      ? null
      : Math.round(
          (state.reviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount) * 10,
        ) / 10;

  return {
    reviews: state.reviews,
    reviewCount,
    averageRating,
    viewerReviewId: viewerHash ? (state.reviewers[viewerHash] ?? null) : null,
    updatedAt: state.updatedAt,
  };
}
