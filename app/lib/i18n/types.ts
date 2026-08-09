// Filename: lib/i18n/types.ts
// Version: v0.13.15

export type NestedTranslations = {
  [key: string]: string | NestedTranslations;
};
