// Filename: hooks/use-share.ts
// Version: v0.13.19

import { useState, useCallback, useRef, useEffect } from 'react';
import { shareTexts } from '@/lib/data';

// 分享功能钩子：实现随机选择宣传文案、复制到剪贴板和反馈机制
export function useShare() {
  const [usedIndices, setUsedIndices] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);
  // Store usedIndices in ref to avoid dependency issues
  const usedIndicesRef = useRef<Set<number>>(new Set());

  // 打乱数组的 Fisher-Yates 洗牌算法
  const shuffleArray = (array: number[]): number[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // 随机选择一条未使用的文案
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
    setUsedIndices(new Set(usedIndicesRef.current));
    setCurrentText(shareTexts[selectedIndex]);
    return shareTexts[selectedIndex];
  }, []);

  // Cleanup timeout on unmount
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // 复制文案到剪贴板（附上应用链接，便于分享落地）
  const copyToClipboard = useCallback(async () => {
    try {
      const text = getRandomText();
      // 动态获取当前站点地址，保证多环境（本地/生产）分享链接均可用
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const shareText = origin ? `${text}\n${origin}` : text;
      await navigator.clipboard.writeText(shareText);
      setCopied(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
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
