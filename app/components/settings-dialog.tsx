// Filename: components/settings-dialog.tsx
// Version: v0.13.23

'use client';

import { useState } from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { useTheme } from '@/context/theme-context';
import { cn } from '@/lib/utils';
import type { DefaultSort, PageSize } from '@/lib/storage';
import type { Locale } from '@/lib/types/router';

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      id="setting-switch"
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

function Select<T extends string | number>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <select
      id="setting-select"
      aria-label={label}
      value={String(value)}
      onChange={(e) => {
        const next = options.find((o) => String(o.value) === e.target.value)?.value;
        if (next !== undefined) onChange(next);
      }}
      className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-900 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-500/40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
    >
      {options.map((o) => (
        <option key={String(o.value)} value={String(o.value)}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <div
      id="setting-segmented"
      role="radiogroup"
      aria-label={label}
      className="inline-flex flex-shrink-0 rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-700 dark:bg-zinc-800"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'rounded-md px-3 py-1 text-xs font-medium transition-colors',
            value === o.value
              ? 'bg-white text-brand-600 shadow-sm dark:bg-zinc-950 dark:text-brand-400'
              : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function SettingRow({
  title,
  desc,
  control,
}: {
  title: string;
  desc: string;
  control: React.ReactNode;
}) {
  return (
    <div id="setting-row" className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-800/40">
      <div className="space-y-1">
        <p className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</p>
        <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{desc}</p>
      </div>
      <div className="flex-shrink-0">{control}</div>
    </div>
  );
}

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
    { value: 'zh-CN' as Locale, label: t('lang.zh') },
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
            control={<Segmented value={theme} onChange={setTheme} options={themeOptions} label={t('settings.appearance')} />}
          />
          <SettingRow
            title={t('settings.language')}
            desc={t('settings.languageDesc')}
            control={<Segmented value={locale} onChange={setLocale} options={localeOptions} label={t('settings.language')} />}
          />
          <SettingRow
            title={t('settings.showModelImage')}
            desc={t('settings.showModelImageDesc')}
            control={
              <Switch checked={showModelImage} onChange={setShowModelImage} label={t('settings.showModelImage')} />
            }
          />
          <SettingRow
            title={t('settings.defaultSort')}
            desc={t('settings.defaultSortDesc')}
            control={<Select value={defaultSort} onChange={setDefaultSort} options={sortOptions} label={t('settings.defaultSort')} />}
          />
          <SettingRow
            title={t('settings.pageSize')}
            desc={t('settings.pageSizeDesc')}
            control={<Select value={pageSize} onChange={setPageSize} options={pageSizeOptions} label={t('settings.pageSize')} />}
          />
          <SettingRow
            title={t('settings.compactDensity')}
            desc={t('settings.compactDensityDesc')}
            control={<Switch checked={compactDensity} onChange={setCompactDensity} label={t('settings.compactDensity')} />}
          />
          <SettingRow
            title={t('settings.reduceMotion')}
            desc={t('settings.reduceMotionDesc')}
            control={<Switch checked={reduceMotion} onChange={setReduceMotion} label={t('settings.reduceMotion')} />}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
