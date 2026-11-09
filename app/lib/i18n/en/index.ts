// Filename: app/lib/i18n/en/index.ts
// Version: v0.13.24

import type { NestedTranslations } from '../types';
import { enPartA } from './part-a';
import { enPartB } from './part-b';

export const en: NestedTranslations = { ...enPartA, ...enPartB };
