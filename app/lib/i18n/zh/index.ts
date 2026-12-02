// Filename: app/lib/i18n/zh/index.ts
// Version: v0.13.29

import type { NestedTranslations } from '../types';
import { zhPartA } from './part-a';
import { zhPartB } from './part-b';

export const zh: NestedTranslations = { ...zhPartA, ...zhPartB };
