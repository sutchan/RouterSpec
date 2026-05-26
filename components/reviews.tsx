// Filename: components/reviews.tsx
// Version: v0.8.0

'use client';

import { useState, type FormEvent } from 'react';
import { useTranslation } from '@/context/translation-context';
import { Star, User } from 'lucide-react';
import type { Review } from '@/lib/types/router';
import { LOCAL_STORAGE_KEYS } from '@/lib/constants';
import {
  validateReviewInput,
  sanitizeInput,
  sanitizeUserName,
  isValidRouterId,
  VALIDATION_RULES
} from '@/lib/validation';
import { loadReviewsData, saveToStorage } from '@/lib/storage';
import { useToast } from '@/context/toast-context';

export function Reviews({ routerId }: { routerId: string }) {
  const { t, interpolate } = useTranslation();
  const { locale } = useTranslation();
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>(() => {
    if (!isValidRouterId(routerId)) {
      console.warn('Invalid routerId provided to Reviews component');
      return [];
    }
    return loadReviewsData(routerId).reviews;
  });
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [userName, setUserName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    const sanitizedComment = sanitizeInput(comment);
    const sanitizedUserName = sanitizeUserName(userName);
    
    const validationErrors = validateReviewInput({
      comment: sanitizedComment,
      userName: sanitizedUserName,
      rating,
      routerId,
    });
    
    if (validationErrors.length > 0) {
      const errorMap: Record<string, string> = {};
      validationErrors.forEach((err) => {
        errorMap[err.field] = err.message;
      });
      setErrors(errorMap);
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const newReview: Review = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        routerId,
        rating,
        comment: sanitizedComment,
        userName: sanitizedUserName,
        date: new Date().toLocaleDateString(locale === 'zh-CN' ? 'zh-CN' : 'en-US'),
      };
      
      const updatedReviews = [newReview, ...reviews];
      setReviews(updatedReviews);
      
      saveToStorage(`${LOCAL_STORAGE_KEYS.REVIEWS_PREFIX}${routerId}`, updatedReviews);
      
      setComment('');
      setUserName('');
      setRating(5);
      
      showToast(t('reviews.success'), 'success');
    } catch (error) {
      console.error('Failed to submit review:', error);
      showToast(t('reviews.submitFailed'), 'error');
      setErrors({ submit: t('reviews.submitFailed') });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const remainingChars = VALIDATION_RULES.COMMENT_MAX_LENGTH - comment.length;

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
              onChange={(e) => {
                setUserName(e.target.value);
                if (errors.userName) {
                  setErrors((prev) => ({ ...prev, userName: '' }));
                }
              }}
              className={`w-full rounded-lg border ${
                errors.userName
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-zinc-300 dark:border-zinc-700 focus:border-emerald-500'
              } bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none`}
              placeholder={t('reviews.yourNickname')}
              maxLength={VALIDATION_RULES.USERNAME_MAX_LENGTH}
              required
            />
            {errors.userName && (
              <p className="text-xs text-red-500">{errors.userName}</p>
            )}
            <p className="text-xs text-zinc-400">
              {interpolate(t('reviews.charsCount'), { count: userName.length, max: VALIDATION_RULES.USERNAME_MAX_LENGTH })}
            </p>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-zinc-500 dark:text-zinc-400">{t('reviews.rating')}</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => {
                    setRating(star);
                    if (errors.rating) {
                      setErrors((prev) => ({ ...prev, rating: '' }));
                    }
                  }}
                  className="focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      star <= rating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-zinc-300 dark:text-zinc-600 hover:text-yellow-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            {errors.rating && (
              <p className="text-xs text-red-500">{errors.rating}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-zinc-500 dark:text-zinc-400">{t('reviews.comment')}</label>
          <textarea
            value={comment}
            onChange={(e) => {
              setComment(e.target.value);
              if (errors.comment) {
                setErrors((prev) => ({ ...prev, comment: '' }));
              }
            }}
            className={`w-full rounded-lg border ${
              errors.comment
                ? 'border-red-500 focus:border-red-500'
                : 'border-zinc-300 dark:border-zinc-700 focus:border-emerald-500'
            } bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none resize-none`}
            rows={4}
            placeholder={t('reviews.shareExperience')}
            maxLength={VALIDATION_RULES.COMMENT_MAX_LENGTH}
            required
          />
          <div className="flex justify-between">
            {errors.comment ? (
              <p className="text-xs text-red-500">{errors.comment}</p>
            ) : (
              <span></span>
            )}
            <p className={`text-xs ${
              remainingChars < 50 ? 'text-orange-500' : 'text-zinc-400'
            }`}>
              {interpolate(t('reviews.charsRemaining'), { count: remainingChars })}
            </p>
          </div>
        </div>

        {errors.submit && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-3 border border-red-200 dark:border-red-800">
            <p className="text-sm text-red-600 dark:text-red-400">{errors.submit}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? t('reviews.submitting') : t('reviews.submit')}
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
              <p className="text-sm text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap break-words">
                {review.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
