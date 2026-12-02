// Filename: app/context/comparison-context.tsx
// Version: v0.13.29

'use client';

import { createContext, useContext, useCallback, useMemo, type ReactNode } from 'react';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import { comparisonStorage } from '@/lib/storage';
import { useStoredState } from '@/hooks/use-stored-state';
import { routerSummaries } from '@/lib/summaries';

interface ComparisonContextType {
  selectedRouters: string[];
  addRouter: (id: string) => boolean;
  removeRouter: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

// 数据下架机型后，本地残留 id 不应继续占用对比名额
const VALID_ROUTER_IDS = new Set(routerSummaries.map((router) => router.id));

// 分享链接 /compare?ids=... 落地：合并已存储选择与 URL 中经过校验的 id
function mergeSharedIds(stored: string[]): string[] {
  let shared: string[] = [];
  if (typeof window !== 'undefined') {
    const raw = new URLSearchParams(window.location.search).get('ids');
    if (raw) {
      shared = raw
        .split(',')
        .filter((id) => /^[A-Za-z0-9_-]{1,64}$/.test(id))
        .filter((id) => VALID_ROUTER_IDS.has(id));
    }
  }
  return Array.from(new Set([...stored.filter((id) => VALID_ROUTER_IDS.has(id)), ...shared])).slice(
    0,
    MAX_COMPARE_COUNT,
  );
}

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const { value: selectedRouters, update: setSelectedRouters } = useStoredState(
    comparisonStorage,
    mergeSharedIds,
  );

  const addRouter = useCallback(
    (id: string) => {
      if (!VALID_ROUTER_IDS.has(id)) return false;
      if (selectedRouters.includes(id) || selectedRouters.length >= MAX_COMPARE_COUNT) return false;
      // 函数式更新 + updater 内二次校验，避免快速连点越界
      setSelectedRouters((prev) =>
        prev.length >= MAX_COMPARE_COUNT || prev.includes(id) ? prev : [...prev, id],
      );
      return true;
    },
    [selectedRouters, setSelectedRouters],
  );

  const removeRouter = useCallback(
    (id: string) => setSelectedRouters((prev) => prev.filter((r) => r !== id)),
    [setSelectedRouters],
  );

  const clearComparison = useCallback(() => setSelectedRouters([]), [setSelectedRouters]);

  // 选中集合以 Set 缓存，卡片高频查询保持 O(1)
  const selectedIds = useMemo(() => new Set(selectedRouters), [selectedRouters]);
  const isInComparison = useCallback((id: string) => selectedIds.has(id), [selectedIds]);

  const value = useMemo(
    () => ({ selectedRouters, addRouter, removeRouter, clearComparison, isInComparison }),
    [selectedRouters, addRouter, removeRouter, clearComparison, isInComparison],
  );

  return <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>;
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}
