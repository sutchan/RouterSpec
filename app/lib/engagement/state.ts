// Filename: app/lib/engagement/state.ts
// Version: v0.13.56

// 对外仍暴露统一入口，内部按点赞、评价与快照聚合拆分，避免单文件继续膨胀
export { emptyLikesState, normalizeLikesState, toggleLikeState } from './likes-state';
export type { LikesMutation } from './likes-state';

export {
  emptyReviewsState,
  normalizeReviewsState,
  appendReviewState,
  removeReviewState,
  summarizeReviews,
} from './reviews-state';
export type { ReviewMutation } from './reviews-state';

export { mergeEngagement } from './summary';
