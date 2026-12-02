// Filename: app/components/skip-link.tsx
// Version: v0.13.29

'use client';

import { useTranslation } from '@/context/translation-context';

// 键盘用户首个焦点：跳转到主内容，文案随三语切换
export function SkipLink() {
  const { t } = useTranslation();

  return (
    <a
      id="skip-to-content"
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
    >
      {t('a11y.skipToContent')}
    </a>
  );
}
