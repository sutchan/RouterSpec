// Filename: lib/storage.ts
// Version: v0.7.1

const STORAGE_PREFIX = 'routerspec_';

interface StorageOptions<T> {
  defaultValue: T;
  serializer?: (value: T) => string;
  deserializer?: (value: string) => T;
  validator?: (value: unknown) => value is T;
}

export function createStorage<T>(key: string, options: StorageOptions<T>) {
  const fullKey = `${STORAGE_PREFIX}${key}`;
  
  const {
    defaultValue,
    serializer = JSON.stringify,
    deserializer = JSON.parse,
    validator
  } = options;

  const get = (): T => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }

    try {
      const item = localStorage.getItem(fullKey);
      if (item === null) {
        return defaultValue;
      }

      const parsed = deserializer(item);
      
      if (validator && !validator(parsed)) {
        console.warn(`Storage validation failed for key: ${fullKey}, using default value`);
        return defaultValue;
      }

      return parsed;
    } catch (error) {
      console.error(`Failed to get storage item for key: ${fullKey}`, error);
      return defaultValue;
    }
  };

  const set = (value: T): void => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      localStorage.setItem(fullKey, serializer(value));
    } catch (error) {
      console.error(`Failed to set storage item for key: ${fullKey}`, error);
    }
  };

  const remove = (): void => {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      localStorage.removeItem(fullKey);
    } catch (error) {
      console.error(`Failed to remove storage item for key: ${fullKey}`, error);
    }
  };

  return { get, set, remove };
}
