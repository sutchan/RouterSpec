// Filename: app/lib/utils.ts
// Version: v0.13.29

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// 合并条件类名并消解 Tailwind 冲突（shadcn/ui 约定）
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
