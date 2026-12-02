// Filename: components/reviews.tsx
// Version: v0.13.29

'use client';

import { useMemo, useState, type FormEvent } from 'react';
import { useTranslation } from '@/context/translation-context';
import { Star, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Review } from '@/lib/types/router';
import { createReviewsStorage } from '@/lib/storage';
import { useStoredState } from '@/hooks/use-stored-state';

// Security: Input length limits to prevent storage pollution and UI overflow
const MAX_USERNAME = 50;
const MAX_COMMENT = 1000;
const MAX_REVIEWS = 50;

// 单机评价 ID：优先 UUID，旧浏览器回退时间戳 + 随机后缀，避免同一毫秒重复 key
function createReviewId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function Reviews({ routerId }: { routerId: string }) {
  const { t } = useTranslation();
  const reviewsStorage = useMemo(() => createReviewsStorage(routerId), [routerId]);
  // 挂载后再读取本地评价，避免 SSR 空数组与客户端已有数据造成 hydration 不一致
  const { value: reviews, update: updateReviews } = useStoredState(reviewsStorage);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [userName, setUserName] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Security: Trim and validate input length before processing
    const trimmedComment = comment.trim();
    const trimmedUserName = userName.trim();
    if (!trimmedComment || !trimmedUserName) return;
    if (trimmedComment.length > MAX_COMMENT || trimmedUserName.length > MAX_USERNAME) return;

    const newReview: Review = {
      id: createReviewId(),
      routerId,
      rating,
      comment: trimmedComment,
      userName: trimmedUserName,
      date: new Date().toISOString().slice(0, 10),
    };

    const updatedReviews = [newReview, ...reviews].slice(0, MAX_REVIEWS);
    updateReviews(updatedReviews);
    setComment('');
    setUserName('');
    setRating(5);
  };

  return (
    <div
      id="reviews-container"
      className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-6"
    >
      <form
        id="reviews-form"
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900"
      >
        <h4 className="font-medium text-zinc-700 dark:text-zinc-200">{t('reviews.writeReview')}</h4>

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="w-full space-y-2 sm:flex-1">
            <label className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('reviews.nickname')}
            </label>
            <Input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              maxLength={MAX_USERNAME}
              placeholder={t('reviews.yourNickname')}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('reviews.rating')}
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`h-6 w-6 ${
                      star <= rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-zinc-300 dark:text-zinc-600'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-zinc-500 dark:text-zinc-400">{t('reviews.comment')}</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={MAX_COMMENT}
            className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-brand-500 focus:outline-none"
            rows={3}
            placeholder={t('reviews.shareExperience')}
            required
          />
        </div>

        <Button type="submit">{t('reviews.submit')}</Button>
      </form>

      <div id="reviews-list" className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-center text-zinc-500 dark:text-zinc-400">{t('reviews.noReviews')}</p>
        ) : (
          reviews.map((review) => (
            <div
              id={`review-card-${review.id}`}
              key={review.id}
              className="border-b border-zinc-200 dark:border-zinc-800 pb-4 last:border-0"
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-zinc-700 dark:text-zinc-200">
                    {review.userName}
                  </span>
                </div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">{review.date}</span>
              </div>
              <div className="mb-2 flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-zinc-200 dark:text-zinc-700'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
