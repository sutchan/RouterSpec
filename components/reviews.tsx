// Filename: components/reviews.tsx
// Version: v0.7.1

'use client';

import { useState, useMemo, type FormEvent } from 'react';
import { useTranslation } from '@/context/translation-context';
import { Star, User } from 'lucide-react';
import type { Review } from '@/lib/types/router';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { createStorage } from '@/lib/storage';

function createReviewsStorage(routerId: string) {
  return createStorage<Review[]>(`${LOCAL_STORAGE_KEYS.REVIEWS_PREFIX}${routerId}`, {
    defaultValue: [],
    validator: (value): value is Review[] => 
      Array.isArray(value) && value.every(item => 
        typeof item.id === 'string' &&
        typeof item.routerId === 'string' &&
        typeof item.rating === 'number' &&
        typeof item.comment === 'string' &&
        typeof item.userName === 'string' &&
        typeof item.date === 'string'
      )
  });
}

export function Reviews({ routerId }: { routerId: string }) {
  const { t } = useTranslation();
  const reviewsStorage = useMemo(() => createReviewsStorage(routerId), [routerId]);
  const [reviews, setReviews] = useState<Review[]>(() => reviewsStorage.get());
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [userName, setUserName] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !userName.trim()) return;

    const newReview: Review = {
      id: Date.now().toString(),
      routerId,
      rating,
      comment,
      userName,
      date: new Date().toLocaleDateString(),
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    reviewsStorage.set(updatedReviews);
    setComment('');
    setUserName('');
    setRating(5);
  };

  return (
    <div className="space-y-8 rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 p-6">
      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">{t('detail.reviews')}</h3>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 p-4 border border-zinc-200 dark:border-zinc-800">
        <h4 className="font-medium text-zinc-700 dark:text-zinc-200">{t('reviews.writeReview')}</h4>

        <div className="flex gap-4">
          <div className="flex-1 space-y-2">
            <label className="text-xs text-zinc-500 dark:text-zinc-400">{t('reviews.nickname')}</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
              placeholder={t('reviews.yourNickname')}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-zinc-500 dark:text-zinc-400">{t('reviews.rating')}</label>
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
                      star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-300 dark:text-zinc-600'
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
            className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-emerald-500 focus:outline-none"
            rows={3}
            placeholder={t('reviews.shareExperience')}
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
        >
          {t('reviews.submit')}
        </button>
      </form>

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-center text-zinc-500 dark:text-zinc-400">{t('reviews.noReviews')}</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="border-b border-zinc-200 dark:border-zinc-800 pb-4 last:border-0">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-zinc-700 dark:text-zinc-200">{review.userName}</span>
                </div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">{review.date}</span>
              </div>
              <div className="mb-2 flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-200 dark:text-zinc-700'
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
