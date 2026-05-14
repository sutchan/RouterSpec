// Filename: components/share-button.tsx
// Version: v0.7.1

'use client';

import { Share2, Check } from 'lucide-react';
import { useShare } from '@/hooks/use-share';
import { useTranslation } from '@/context/translation-context';
import { motion, AnimatePresence } from 'motion/react';

export function ShareButton() {
  const { copyToClipboard, copied } = useShare();
  const { t } = useTranslation();

  const handleShare = async () => {
    await copyToClipboard();
  };

  return (
    <button
      onClick={handleShare}
      className="group relative inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-5 py-2.5 font-medium text-white backdrop-blur-sm transition-all hover:bg-zinc-800 hover:text-emerald-400 hover:border-emerald-500/50"
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flex items-center gap-2"
          >
            <Check className="h-4 w-4 text-emerald-400" />
            <span className="text-emerald-400">{t('share.copied')}</span>
          </motion.span>
        ) : (
          <motion.span
            key="share"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="flex items-center gap-2"
          >
            <Share2 className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>{t('share.label')}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
