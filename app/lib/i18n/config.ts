// Filename: app/lib/i18n/config.ts
// Version: v0.13.29

// 语言优先级：简体中文（默认）→ 繁体中文 → 英文；繁中/英文缺失词条回退简中
export const LOCALES = ['zh', 'zh-Hant', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'zh';
export const FALLBACK_LOCALE: Locale = 'zh';

// html lang 取值：简中 zh、繁中 zh-Hant、英文 en
export const HTML_LANG: Record<Locale, string> = {
  zh: 'zh',
  'zh-Hant': 'zh-Hant',
  en: 'en',
};

// localStorage 偏好必须做枚举校验，避免非法值注入
export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

// 浏览器语言归一化：支持 zh-TW/zh-Hant 等常见写法
export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) return DEFAULT_LOCALE;
  const lower = value.toLowerCase();
  if (lower.startsWith('zh-hant') || lower === 'zh-tw' || lower === 'tw') return 'zh-Hant';
  if (lower.startsWith('en')) return 'en';
  if (lower.startsWith('zh')) return 'zh';
  return FALLBACK_LOCALE;
}
