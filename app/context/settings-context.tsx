// Filename: app/context/settings-context.tsx
// Version: v0.13.24

'use client';

import { createContext, useContext, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import { settingsStorage, type AppSettings, type DefaultSort, type PageSize } from '@/lib/storage';
import { useStoredState } from '@/hooks/use-stored-state';

interface SettingsContextType {
  showModelImage: boolean;
  setShowModelImage: (value: boolean) => void;
  defaultSort: DefaultSort;
  setDefaultSort: (value: DefaultSort) => void;
  pageSize: PageSize;
  setPageSize: (value: PageSize) => void;
  compactDensity: boolean;
  setCompactDensity: (value: boolean) => void;
  reduceMotion: boolean;
  setReduceMotion: (value: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const { value: settings, update: setSettings } = useStoredState(settingsStorage);

  // 将偏好同步到 <html> 的 data 属性，由全局 CSS 控制密度与动画
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.reduceMotion = settings.reduceMotion ? 'true' : 'false';
    el.dataset.density = settings.compactDensity ? 'compact' : 'comfortable';
  }, [settings.reduceMotion, settings.compactDensity]);

  const setShowModelImage = useCallback(
    (value: boolean) => setSettings((prev) => ({ ...prev, showModelImage: value })),
    [setSettings],
  );
  const setDefaultSort = useCallback(
    (value: DefaultSort) => setSettings((prev) => ({ ...prev, defaultSort: value })),
    [setSettings],
  );
  const setPageSize = useCallback(
    (value: PageSize) => setSettings((prev) => ({ ...prev, pageSize: value })),
    [setSettings],
  );
  const setCompactDensity = useCallback(
    (value: boolean) => setSettings((prev) => ({ ...prev, compactDensity: value })),
    [setSettings],
  );
  const setReduceMotion = useCallback(
    (value: boolean) => setSettings((prev) => ({ ...prev, reduceMotion: value })),
    [setSettings],
  );

  const value = useMemo(
    () => ({
      showModelImage: settings.showModelImage,
      setShowModelImage,
      defaultSort: settings.defaultSort,
      setDefaultSort,
      pageSize: settings.pageSize,
      setPageSize,
      compactDensity: settings.compactDensity,
      setCompactDensity,
      reduceMotion: settings.reduceMotion,
      setReduceMotion,
    }),
    [
      settings.showModelImage,
      settings.defaultSort,
      settings.pageSize,
      settings.compactDensity,
      settings.reduceMotion,
      setShowModelImage,
      setDefaultSort,
      setPageSize,
      setCompactDensity,
      setReduceMotion,
    ],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
