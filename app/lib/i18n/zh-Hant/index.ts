// Filename: app/lib/i18n/zh-Hant/index.ts
// Version: v0.13.24

import type { NestedTranslations } from '../types';
import { zhHantPartA } from './part-a';
import { zhHantPartB } from './part-b';

export const zhHant: NestedTranslations = { ...zhHantPartA, ...zhHantPartB };
