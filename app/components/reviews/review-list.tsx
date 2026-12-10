// Filename: app/components/reviews/review-list.tsx
// Version: v0.13.48

'use client';

import { Star, Trash2, User } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import type { Review } from '@/lib/types/router';

interface ReviewListProps {
  reviews: Review[];
  myReviewId: string | null;
  deletePending: boolean;
  onDelete: () => void;
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} / 5`} className="flex">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${
            index < rating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-200 dark:text-zinc-700'
          }`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function ReviewList({ reviews, myReviewId, deletePending, onDelete }: ReviewListProps) {
  const { t } = useTranslation();

  if (reviews.length === 0) {
    return (
      <div id="reviews-empty" className="py-8 text-center">
        <p className="text-zinc-500 dark:text-zinc-400">{t('reviews.noReviews')}</p>
      </div>
    );
  }

  return (
    <div id="reviews-list" className="space-y-4">
      {reviews.map((review) => {
        const isMine = review.id === myReviewId;
        return (
          <article
            id={`review-card-${review.id}`}
            key={review.id}
            className={`rounded-xl border px-4 py-3 ${
              isMine
                ? 'border-brand-200 bg-brand-50/50 dark:border-brand-500/30 dark:bg-brand-500/5'
                : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40'
            }`}
          >
            <div className="mb-2 flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  <User className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="truncate font-medium text-zinc-700 dark:text-zinc-200">
                  {review.userName}
                </span>
                {isMine && (
                  <span className="shrink-0 rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                    {t('reviews.myReview')}
                  </span>
                )}
              </div>
              <time
                dateTime={review.createdAt ?? review.date}
                className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400"
              >
                {review.date}
              </time>
            </div>

            <div className="mb-2 flex items-center justify-between gap-3">
              <RatingStars rating={review.rating} />
              {isMine && (
                <button
                  type="button"
                  id="delete-my-review-btn"
                  onClick={onDelete}
                  disabled={deletePending}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40 disabled:cursor-not-allowed disabled:opacity-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {deletePending ? t('reviews.deleting') : t('reviews.deleteMyReview')}
                </button>
              )}
            </div>

            <p className="whitespace-pre-line text-sm text-zinc-600 dark:text-zinc-400">
              {review.comment}
            </p>
          </article>
        );
      })}
    </div>
  );
}
