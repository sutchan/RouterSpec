// Filename: app/lib/i18n/zh/index.ts
// Version: v0.13.45

import type { NestedTranslations } from '../types';
import { zhPartA } from './part-a';
import { zhPartB } from './part-b';
import { zhPages } from './pages';

export const zh: NestedTranslations = { ...zhPartA, ...zhPartB, ...zhPages };
