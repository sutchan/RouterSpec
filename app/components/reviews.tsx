// Filename: app/components/reviews.tsx
// Version: v0.13.48

'use client';

import { Heart, RefreshCw, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/context/translation-context';
import { useRouterEngagement } from '@/hooks/use-router-engagement';
import { ReviewForm } from '@/components/reviews/review-form';
import { ReviewList } from '@/components/reviews/review-list';

export function Reviews({ routerId }: { routerId: string }) {
  const { t, interpolate } = useTranslation();
  const {
    data,
    loading,
    loadError,
    actionError,
    likePending,
    submitPending,
    deletePending,
    retry,
    toggleRouterLike,
    publishReview,
    deleteMyReview,
  } = useRouterEngagement(routerId);

  const averageLabel =
    data && data.averageRating !== null
      ? interpolate(t('reviews.ratingSummary'), {
          rating: data.averageRating,
          count: data.reviewCount,
        })
      : t('reviews.noReviews');

  const actionErrorText = actionError
    ? t(
        actionError === 'storage_unavailable' || actionError === 'request_failed'
          ? 'reviews.serviceUnavailable'
          : actionError === 'rate_limited'
            ? 'reviews.tooFrequent'
            : actionError === 'already_reviewed'
              ? 'reviews.alreadyReviewed'
              : actionError === 'network_error'
                ? 'reviews.networkError'
                : 'reviews.actionFailed',
      )
    : null;

  const handleDelete = () => {
    if (typeof window !== 'undefined' && !window.confirm(t('reviews.deleteConfirm'))) return;
    void deleteMyReview();
  };

  return (
    <div
      id="reviews-container"
      className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6"
    >
      <div
        id="community-stats"
        className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
            {t('reviews.community')}
          </p>
          <p id="review-average" className="mt-1 font-medium text-zinc-900 dark:text-white">
            {data ? averageLabel : t('reviews.loading')}
          </p>
        </div>

        <button
          type="button"
          id="router-like-btn"
          onClick={() => void toggleRouterLike()}
          disabled={!data || loading || likePending}
          aria-pressed={data?.viewerLiked ?? false}
          aria-label={interpolate(t('reviews.likeAria'), { count: data?.likes ?? 0 })}
          className={`inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border px-4 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto ${
            data?.viewerLiked
              ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300'
              : 'border-zinc-200 bg-white text-zinc-700 hover:border-rose-200 hover:text-rose-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-rose-500/40 dark:hover:text-rose-300'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${data?.viewerLiked ? 'fill-rose-500 text-rose-500' : ''}`}
            aria-hidden="true"
          />
          <span>{data?.viewerLiked ? t('reviews.liked') : t('reviews.likes')}</span>
          <span id="like-count" className="tabular-nums">
            {data?.likes ?? 0}
          </span>
        </button>
      </div>

      {loading ? (
        <div id="reviews-loading" className="space-y-3" role="status" aria-live="polite">
          <div className="h-4 w-40 animate-pulse rounded bg-zinc-200 motion-reduce:animate-none dark:bg-zinc-800" />
          <div className="h-24 animate-pulse rounded-xl bg-zinc-100 motion-reduce:animate-none dark:bg-zinc-800/60" />
          <p className="sr-only">{t('reviews.loading')}</p>
        </div>
      ) : loadError ? (
        <div
          id="reviews-load-error"
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-4 text-sm dark:border-red-500/30 dark:bg-red-500/10"
        >
          <p className="text-red-700 dark:text-red-300">{t('reviews.loadFailed')}</p>
          <Button
            id="reviews-retry-btn"
            type="button"
            variant="secondary"
            onClick={retry}
            className="mt-3 h-11"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            {t('reviews.retry')}
          </Button>
        </div>
      ) : (
        <>
          {data && !data.viewerReviewId && (
            <ReviewForm pending={submitPending} disabled={submitPending} onSubmit={publishReview} />
          )}

          {data?.viewerReviewId && (
            <div
              id="reviewed-notice"
              className="flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm dark:border-brand-500/30 dark:bg-brand-500/10"
            >
              <ShieldCheck
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 dark:text-brand-300"
                aria-hidden="true"
              />
              <p className="text-brand-800 dark:text-brand-200">{t('reviews.youReviewed')}</p>
            </div>
          )}

          {actionErrorText && (
            <p
              id="reviews-action-error"
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300"
            >
              {actionErrorText}
            </p>
          )}

          {data && (
            <ReviewList
              reviews={data.reviews}
              myReviewId={data.viewerReviewId}
              deletePending={deletePending}
              onDelete={handleDelete}
            />
          )}
        </>
      )}
    </div>
  );
}
