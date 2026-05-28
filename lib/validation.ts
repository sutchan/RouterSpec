// Filename: lib/validation.ts
// Version: v0.8.0

export const VALIDATION_RULES = {
  COMMENT_MAX_LENGTH: 500,
  USERNAME_MIN_LENGTH: 2,
  USERNAME_MAX_LENGTH: 30,
  RATING_MIN: 1,
  RATING_MAX: 5,
} as const;

export interface ValidationError {
  field: string;
  message: string;
}

export interface ReviewInput {
  comment: string;
  userName: string;
  rating: number;
  routerId: string;
}

export function validateReviewInput(input: ReviewInput): ValidationError[] {
  const errors: ValidationError[] = [];

  // 用户名验证
  if (!input.userName || input.userName.trim().length === 0) {
    errors.push({
      field: 'userName',
      message: '请输入昵称',
    });
  } else if (input.userName.trim().length < VALIDATION_RULES.USERNAME_MIN_LENGTH) {
    errors.push({
      field: 'userName',
      message: `昵称至少需要 ${VALIDATION_RULES.USERNAME_MIN_LENGTH} 个字符`,
    });
  } else if (input.userName.trim().length > VALIDATION_RULES.USERNAME_MAX_LENGTH) {
    errors.push({
      field: 'userName',
      message: `昵称不能超过 ${VALIDATION_RULES.USERNAME_MAX_LENGTH} 个字符`,
    });
  }

  // 评分验证
  if (typeof input.rating !== 'number' || 
      input.rating < VALIDATION_RULES.RATING_MIN || 
      input.rating > VALIDATION_RULES.RATING_MAX) {
    errors.push({
      field: 'rating',
      message: '请选择 1-5 星评分',
    });
  }

  // 评论验证
  if (!input.comment || input.comment.trim().length === 0) {
    errors.push({
      field: 'comment',
      message: '请输入评论内容',
    });
  } else if (input.comment.trim().length > VALIDATION_RULES.COMMENT_MAX_LENGTH) {
    errors.push({
      field: 'comment',
      message: `评论不能超过 ${VALIDATION_RULES.COMMENT_MAX_LENGTH} 个字符`,
    });
  }

  // 路由器ID验证
  if (!input.routerId || input.routerId.trim().length === 0) {
    errors.push({
      field: 'routerId',
      message: '无效的路由器 ID',
    });
  }

  return errors;
}

export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // 移除 < > 防止 XSS
    .slice(0, VALIDATION_RULES.COMMENT_MAX_LENGTH); // 限制长度
}

export function sanitizeUserName(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '')
    .slice(0, VALIDATION_RULES.USERNAME_MAX_LENGTH);
}

export function isValidRouterId(id: string): boolean {
  return typeof id === 'string' && id.length > 0 && /^[a-z0-9-_]+$/i.test(id);
}

export function isValidRating(rating: number): boolean {
  return (
    typeof rating === 'number' &&
    rating >= VALIDATION_RULES.RATING_MIN &&
    rating <= VALIDATION_RULES.RATING_MAX &&
    rating === Math.floor(rating)
  );
}
