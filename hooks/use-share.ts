// Filename: hooks/use-share.ts
// Version: v0.7.1

import { useState, useCallback } from 'react';
import { shareTexts } from '@/lib/data';

/**
 * 分享功能钩子
 * 实现随机选择宣传文案、复制到剪贴板和反馈机制
 */
export function useShare() {
  const [usedIndices, setUsedIndices] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);

  /**
   * 打乱数组 - Fisher-Yates 洗牌算法
   */
  const shuffleArray = (array: any[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  /**
   * 随机选择一条未使用的文�?   */
  const getRandomText = useCallback(() => {
    let availableIndices: number[] = [];
    
    for (let i = 0; i < shareTexts.length; i++) {
      if (!usedIndices.has(i)) {
        availableIndices.push(i);
      }
    }

    let selectedIndex: number;

    if (availableIndices.length === 0) {
      setUsedIndices(new Set());
      selectedIndex = Math.floor(Math.random() * shareTexts.length);
    } else {
      const shuffled = shuffleArray(availableIndices);
      selectedIndex = shuffled[0];
    }

    setUsedIndices(prev => new Set(prev).add(selectedIndex));
    setCurrentText(shareTexts[selectedIndex]);
    return shareTexts[selectedIndex];
  }, [usedIndices]);

  /**
   * 复制文案到剪贴板
   */
  const copyToClipboard = useCallback(async () => {
    try {
      const text = getRandomText();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      
      setTimeout(() => {
        setCopied(false);
      }, 2000);
      
      return true;
    } catch (error) {
      console.error('复制失败:', error);
      return false;
    }
  }, [getRandomText]);

  return {
    copyToClipboard,
    copied,
    currentText
  };
}

