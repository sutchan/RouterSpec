// Filename: context/comparison-context.tsx
// Version: v0.8.0

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { MAX_COMPARE_COUNT, LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { loadComparisonData, saveToStorage } from '@/lib/storage';
import { useToast } from './toast-context';

interface ComparisonContextType {
  selectedRouters: string[];
  addRouter: (id: string) => void;
  removeRouter: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [selectedRouters, setSelectedRouters] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    const data = loadComparisonData();
    return data.selectedRouters;
  });
  const { showToast } = useToast();

  useEffect(() => {
    saveToStorage(LOCAL_STORAGE_KEYS.COMPARISON_ROUTERS, selectedRouters);
  }, [selectedRouters]);

  const addRouter = (id: string) => {
    if (selectedRouters.length >= MAX_COMPARE_COUNT) {
      showToast('最多只能对比 4 款路由器', 'warning');
      return;
    }
    if (!selectedRouters.includes(id)) {
      setSelectedRouters([...selectedRouters, id]);
    }
  };

  const removeRouter = (id: string) => {
    setSelectedRouters(selectedRouters.filter((r: string) => r !== id));
  };

  const clearComparison = () => {
    setSelectedRouters([]);
  };

  const isInComparison = (id: string) => {
    return selectedRouters.includes(id);
  };

  return (
    <ComparisonContext.Provider
      value={{ selectedRouters, addRouter, removeRouter, clearComparison, isInComparison }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}
