// Filename: components/settings-dialog.tsx
// Version: v0.13.29

'use client';

import { useState } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { useTheme } from '@/context/theme-context';
import type { DefaultSort, PageSize } from '@/lib/storage';
import type { Locale } from '@/lib/translations';
import {
  SettingRow,
  SettingsSegmented,
  SettingsSelect,
  SettingsSwitch,
} from '@/components/settings/controls';

export function SettingsDialog() {
  const { t, locale, setLocale } = useTranslation();
  const { theme, setTheme } = useTheme();
  const {
    showModelImage,
    setShowModelImage,
    defaultSort,
    setDefaultSort,
    pageSize,
    setPageSize,
    compactDensity,
    setCompactDensity,
    reduceMotion,
    setReduceMotion,
  } = useSettings();
  const [open, setOpen] = useState(false);

  const sortOptions = [
    { value: 'date' as DefaultSort, label: t('sort.date') },
    { value: 'price' as DefaultSort, label: t('sort.price') },
    { value: 'model' as DefaultSort, label: t('sort.model') },
  ];

  const pageSizeOptions = [
    { value: 12 as PageSize, label: '12' },
    { value: 24 as PageSize, label: '24' },
    { value: 48 as PageSize, label: '48' },
  ];

  const themeOptions = [
    { value: 'light' as const, label: t('theme.light') },
    { value: 'dark' as const, label: t('theme.dark') },
  ];

  const localeOptions = [
    { value: 'zh' as Locale, label: t('lang.zh') },
    { value: 'zh-Hant' as Locale, label: t('lang.zhHant') },
    { value: 'en' as Locale, label: t('lang.en') },
  ];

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
      <DialogContent id="settings-dialog-content">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-xl">{t('settings.title')}</DialogTitle>
        </DialogHeader>
        <div id="settings-body" className="max-h-[70vh] space-y-4 overflow-y-auto px-6 py-6">
          <SettingRow
            title={t('settings.appearance')}
            desc={t('settings.appearanceDesc')}
            control={
              <SettingsSegmented
                value={theme}
                onChange={setTheme}
                options={themeOptions}
                label={t('settings.appearance')}
              />
            }
          />
          <SettingRow
            title={t('settings.language')}
            desc={t('settings.languageDesc')}
            control={
              <SettingsSegmented
                value={locale}
                onChange={setLocale}
                options={localeOptions}
                label={t('settings.language')}
              />
            }
          />
          <SettingRow
            title={t('settings.showModelImage')}
            desc={t('settings.showModelImageDesc')}
            control={
              <SettingsSwitch
                checked={showModelImage}
                onChange={setShowModelImage}
                label={t('settings.showModelImage')}
              />
            }
          />
          <SettingRow
            title={t('settings.defaultSort')}
            desc={t('settings.defaultSortDesc')}
            control={
              <SettingsSelect
                value={defaultSort}
                onChange={setDefaultSort}
                options={sortOptions}
                label={t('settings.defaultSort')}
              />
            }
          />
          <SettingRow
            title={t('settings.pageSize')}
            desc={t('settings.pageSizeDesc')}
            control={
              <SettingsSelect
                value={pageSize}
                onChange={setPageSize}
                options={pageSizeOptions}
                label={t('settings.pageSize')}
              />
            }
          />
          <SettingRow
            title={t('settings.compactDensity')}
            desc={t('settings.compactDensityDesc')}
            control={
              <SettingsSwitch
                checked={compactDensity}
                onChange={setCompactDensity}
                label={t('settings.compactDensity')}
              />
            }
          />
          <SettingRow
            title={t('settings.reduceMotion')}
            desc={t('settings.reduceMotionDesc')}
            control={
              <SettingsSwitch
                checked={reduceMotion}
                onChange={setReduceMotion}
                label={t('settings.reduceMotion')}
              />
            }
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
