// Filename: app/lib/i18n/en/index.ts
// Version: v0.13.45

import type { NestedTranslations } from '../types';
import { enPartA } from './part-a';
import { enPartB } from './part-b';
import { enPages } from './pages';

export const en: NestedTranslations = { ...enPartA, ...enPartB, ...enPages };
