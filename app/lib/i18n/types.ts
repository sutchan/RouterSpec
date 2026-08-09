// Filename: lib/i18n/types.ts
// Version: v0.13.2

export type NestedTranslations = {
  [key: string]: string | NestedTranslations;
};
