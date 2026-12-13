// Filename: app/lib/engagement/summary.ts
// Version: v0.13.56

import type { EngagementSnapshot, RouterLikesState, RouterReviewsState } from './types';
import { summarizeReviews } from './reviews-state';

export function mergeEngagement(
  likesState: RouterLikesState,
  reviewsState: RouterReviewsState,
  viewerHash?: string,
): EngagementSnapshot {
  const likes = Object.keys(likesState.likedBy).length;
  const reviewSummary = summarizeReviews(reviewsState, viewerHash);

  return {
    routerId: likesState.routerId,
    likes,
    viewerLiked: viewerHash
      ? Object.prototype.hasOwnProperty.call(likesState.likedBy, viewerHash)
      : false,
    viewerReviewId: reviewSummary.viewerReviewId,
    reviews: reviewSummary.reviews,
    reviewCount: reviewSummary.reviewCount,
    averageRating: reviewSummary.averageRating,
    updatedAt:
      likesState.updatedAt > reviewsState.updatedAt ? likesState.updatedAt : reviewsState.updatedAt,
  };
}
