// Filename: hooks/use-share.ts
// Version: v0.11.0

import { useState, useCallback, useRef, useEffect } from 'react';
import { shareTexts } from '@/lib/data';

/**
 * Fisher-Yates shuffle algorithm (module-level pure function)
 */
function shuffleArray(array: number[]): number[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

/**
 * Copy text to clipboard with execCommand fallback for older browsers
 */
async function copyToClipboardWithFallback(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      return success;
    } catch {
      return false;
    }
  }
}

/**
 * 分享功能钩子
 * 实现随机选择宣传文案、复制到剪贴板和反馈机制
 */
export function useShare() {
  const [copied, setCopied] = useState(false);
  const usedIndicesRef = useRef<Set<number>>(new Set());

  /**
   * 随机选择一条未使用的文案
   */
  const getRandomText = useCallback(() => {
    const availableIndices: number[] = [];

    for (let i = 0; i < shareTexts.length; i++) {
      if (!usedIndicesRef.current.has(i)) {
        availableIndices.push(i);
      }
    }

    let selectedIndex: number;

    if (availableIndices.length === 0) {
      usedIndicesRef.current = new Set();
      selectedIndex = Math.floor(Math.random() * shareTexts.length);
    } else {
      const shuffled = shuffleArray(availableIndices);
      selectedIndex = shuffled[0];
    }

    usedIndicesRef.current = new Set(usedIndicesRef.current).add(selectedIndex);
    return shareTexts[selectedIndex];
  }, []);

  // Cleanup timeout on unmount
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  /**
   * 复制文案到剪贴板
   */
  const copyToClipboard = useCallback(async () => {
    try {
      const text = getRandomText();
      const success = await copyToClipboardWithFallback(text);
      if (success) {
        setCopied(true);

        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          setCopied(false);
        }, 2000);

        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [getRandomText]);

  return {
    copyToClipboard,
    copied,
  };
}
