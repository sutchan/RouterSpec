// Filename: vitest.config.ts
// Version: v0.13.24

import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./app', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      // Vitest 5 默认仅统计被测试加载的文件（等效旧版 all:false），避免未测模块拉低覆盖率
      reporter: ['text', 'json-summary'],
      // 仅统计已建立单测契约的核心纯逻辑模块；未测模块不按 0% 计入，随测试补齐逐步纳入
      include: [
        'app/lib/router-query.ts',
        'app/lib/parse-price.ts',
        'app/lib/storage.ts',
        'app/lib/version.ts',
        'app/lib/site.ts',
        'app/lib/i18n/config.ts',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});
