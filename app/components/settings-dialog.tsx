// Filename: components/settings-dialog.tsx
// Version: v0.13.17

'use client';

import { useState } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { cn } from '@/lib/utils';

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
        checked ? 'bg-brand-600' : 'bg-zinc-300 dark:bg-zinc-700'
      )}
    >
      <span
        className={cn(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform',
          checked ? 'translate-x-5' : 'translate-x-0.5'
        )}
      />
    </button>
  );
}

export function SettingsDialog() {
  const { t } = useTranslation();
  const { showModelImage, setShowModelImage } = useSettings();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white touch-target"
        aria-label={t('settings.title')}
      >
        <SettingsIcon className="h-5 w-5" />
      </button>
      <DialogContent>
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-xl">{t('settings.title')}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 px-6 py-6">
          <div className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/40">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                {t('settings.showModelImage')}
              </p>
              <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {t('settings.showModelImageDesc')}
              </p>
            </div>
            <Switch
              checked={showModelImage}
              onChange={setShowModelImage}
              label={t('settings.showModelImage')}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
