// Filename: context/comparison-context.tsx
// Version: v0.11.0

'use client';

import { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef, type ReactNode } from 'react';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import { comparisonStorage } from '@/lib/storage';

interface ComparisonContextType {
  selectedRouters: string[];
  addRouter: (id: string) => boolean;
  removeRouter: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [selectedRouters, setSelectedRouters] = useState<string[]>(() =>
    comparisonStorage.load()
  );

  // Ref to access latest state in callbacks without stale closures
  const selectedRoutersRef = useRef(selectedRouters);
  useEffect(() => {
    selectedRoutersRef.current = selectedRouters;
    comparisonStorage.save(selectedRouters);
  }, [selectedRouters]);

  const selectedRoutersSet = useMemo(() => new Set(selectedRouters), [selectedRouters]);

  const addRouter = useCallback((id: string) => {
    const current = selectedRoutersRef.current;
    if (current.length >= MAX_COMPARE_COUNT) return false;
    if (current.includes(id)) return false;
    setSelectedRouters([...current, id]);
    return true;
  }, []);

  const removeRouter = useCallback((id: string) => {
    setSelectedRouters((prev) => prev.filter((r) => r !== id));
  }, []);

  const clearComparison = useCallback(() => {
    setSelectedRouters([]);
  }, []);

  const isInComparison = useCallback((id: string) => {
    return selectedRoutersSet.has(id);
  }, [selectedRoutersSet]);

  const value = useMemo(() => ({
    selectedRouters,
    addRouter,
    removeRouter,
    clearComparison,
    isInComparison,
  }), [selectedRouters, addRouter, removeRouter, clearComparison, isInComparison]);

  return (
    <ComparisonContext.Provider value={value}>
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
