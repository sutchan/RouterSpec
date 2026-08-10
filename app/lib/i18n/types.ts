// Filename: lib/i18n/types.ts
// Version: v0.13.20

export type NestedTranslations = {
  [key: string]: string | NestedTranslations;
};
