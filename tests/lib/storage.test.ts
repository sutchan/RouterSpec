// Filename: tests/lib/storage.test.ts
// Version: v0.13.25
// @vitest-environment jsdom

import { createStorage, isValidSettings, isValidStringArray, isValidTheme } from '@/lib/storage';

describe('createStorage', () => {
  beforeEach(() => localStorage.clear());

  it('默认值、写入与读取', () => {
    const storage = createStorage<string[]>({ key: 'test_list', defaultValue: [] });
    expect(storage.load()).toEqual([]);
    expect(storage.has()).toBe(false);
    expect(storage.save(['a'])).toBe(true);
    expect(storage.load()).toEqual(['a']);
    expect(storage.has()).toBe(true);
  });

  it('校验失败与损坏 JSON 都回退默认值', () => {
    const storage = createStorage<string[]>({
      key: 'test_validated',
      defaultValue: ['fallback'],
      validator: isValidStringArray,
    });
    localStorage.setItem('test_validated', JSON.stringify([1, 2]));
    expect(storage.load()).toEqual(['fallback']);
    localStorage.setItem('test_validated', '{ broken');
    expect(storage.load()).toEqual(['fallback']);
  });

  it('remove 清理键值', () => {
    const storage = createStorage({ key: 'test_remove', defaultValue: 0 });
    storage.save(1);
    expect(storage.remove()).toBe(true);
    expect(storage.has()).toBe(false);
  });
});

describe('validators', () => {
  it('设置项必须是完整且合法的枚举', () => {
    expect(
      isValidSettings({
        showModelImage: true,
        defaultSort: 'price',
        pageSize: 24,
        compactDensity: false,
        reduceMotion: true,
      }),
    ).toBe(true);
    expect(isValidSettings({ pageSize: 99 })).toBe(false);
    expect(isValidSettings(null)).toBe(false);
  });

  it('主题枚举校验', () => {
    expect(isValidTheme('dark')).toBe(true);
    expect(isValidTheme('light')).toBe(true);
    expect(isValidTheme('blue')).toBe(false);
  });
});
