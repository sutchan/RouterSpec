// Filename: app/lib/engagement/state-utils.ts
// Version: v0.13.56

export const EPOCH = '1970-01-01T00:00:00.000Z';

export function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}
