// Filename: app/components/share-button.tsx
// Version: v0.13.24

'use client';

import { Share2, Check } from 'lucide-react';
import { useShare } from '@/hooks/use-share';
import { useTranslation } from '@/context/translation-context';

// 用 CSS 过渡替代完整动画库，减少客户端依赖
export function ShareButton() {
  const { copyToClipboard, copied } = useShare();
  const { t } = useTranslation();

  return (
    <button
      id="share-button"
      type="button"
      onClick={() => void copyToClipboard()}
      className="group inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-5 py-2.5 font-medium text-white backdrop-blur-sm transition-all hover:bg-zinc-800 hover:text-brand-400 hover:border-brand-500/50"
    >
      <span className={`transition-transform duration-200 ${copied ? 'scale-110' : 'scale-100'}`}>
        {copied ? (
          <Check className="h-4 w-4 text-brand-400" />
        ) : (
          <Share2 className="h-4 w-4 group-hover:scale-110 transition-transform" />
        )}
      </span>
      <span className={copied ? 'text-brand-400' : ''}>
        {copied ? t('share.copied') : t('share.label')}
      </span>
    </button>
  );
}
