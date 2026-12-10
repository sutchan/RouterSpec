// Filename: app/components/reviews/review-form.tsx
// Version: v0.13.48

'use client';

import { useState, type FormEvent } from 'react';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTranslation } from '@/context/translation-context';
import { MAX_REVIEW_COMMENT, MAX_REVIEW_USERNAME, type ReviewInput } from '@/lib/engagement/types';

interface ReviewFormProps {
  pending: boolean;
  disabled: boolean;
  onSubmit: (input: ReviewInput) => Promise<boolean>;
}

export function ReviewForm({ pending, disabled, onSubmit }: ReviewFormProps) {
  const { t } = useTranslation();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [userName, setUserName] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || disabled) return;

    const trimmedComment = comment.trim();
    const trimmedUserName = userName.trim();
    if (!trimmedComment || !trimmedUserName) return;

    const success = await onSubmit({
      userName: trimmedUserName,
      rating,
      comment: trimmedComment,
    });
    if (!success) return;

    setComment('');
    setUserName('');
    setRating(5);
  };

  return (
    <form
      id="reviews-form"
      onSubmit={handleSubmit}
      aria-busy={pending}
      className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-medium text-zinc-700 dark:text-zinc-200">
            {t('reviews.writeReview')}
          </h3>
          <p id="review-form-hint" className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {t('reviews.publicHint')}
          </p>
        </div>
        <span className="text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
          {comment.length}/{MAX_REVIEW_COMMENT}
        </span>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="w-full space-y-2 sm:flex-1">
          <label htmlFor="review-nickname" className="text-xs text-zinc-500 dark:text-zinc-400">
            {t('reviews.nickname')}
          </label>
          <Input
            id="review-nickname"
            type="text"
            value={userName}
            onChange={(event) => setUserName(event.target.value)}
            maxLength={MAX_REVIEW_USERNAME}
            placeholder={t('reviews.yourNickname')}
            aria-describedby="review-form-hint"
            disabled={pending}
            required
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="text-xs text-zinc-500 dark:text-zinc-400">
            {t('reviews.rating')}
          </legend>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                id={`review-rating-${star}`}
                onClick={() => setRating(star)}
                disabled={pending}
                aria-label={`${t('reviews.rating')} ${star}`}
                aria-pressed={star === rating}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 dark:hover:bg-zinc-800"
              >
                <Star
                  className={`h-5 w-5 ${
                    star <= rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-zinc-300 dark:text-zinc-600'
                  }`}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="space-y-2">
        <label htmlFor="review-comment" className="text-xs text-zinc-500 dark:text-zinc-400">
          {t('reviews.comment')}
        </label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={MAX_REVIEW_COMMENT}
          className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 shadow-sm transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500"
          rows={4}
          placeholder={t('reviews.shareExperience')}
          aria-describedby="review-form-hint"
          disabled={pending}
          required
        />
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" className="h-11 min-w-28" disabled={pending || disabled}>
          {pending ? t('reviews.submitting') : t('reviews.submit')}
        </Button>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {t('reviews.onePerRouter')}
        </span>
      </div>
    </form>
  );
}
