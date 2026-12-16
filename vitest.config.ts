// Filename: vitest.config.ts
// Version: v0.13.56

import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./app', import.meta.url)) },
  },
  test: {
    // 本机 Vitest 5 具名导入的运行时上下文不稳定，统一使用全局测试 API
    globals: true,
    // 本机 forks worker 启动偶发超时；threads 池在 Windows/CI 上均稳定
    pool: 'threads',
    fileParallelism: false,
    isolate: false,
    environment: 'node',
    include: ['tests/**/*.test.ts', 'tests/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      // 只统计已建立测试契约的模块（lib / 数据派生 / Hook / Context / 关键组件），
      // 避免纯入口文件拉低门禁；新增受测模块时同步追加到本清单。
      include: [
        'app/lib/router-query.ts',
        'app/lib/parse-price.ts',
        'app/lib/storage.ts',
        'app/lib/version.ts',
        'app/lib/site.ts',
        'app/lib/i18n/config.ts',
        'app/lib/summaries.ts',
        'app/lib/brand-config.ts',
        'app/lib/router-images.ts',
        'app/lib/utils.ts',
        'app/lib/translations.ts',
        'app/lib/engagement/identity.ts',
        'app/lib/engagement/rate-limit.ts',
        'app/lib/engagement/likes-state.ts',
        'app/lib/engagement/reviews-state.ts',
        'app/lib/engagement/summary.ts',
        'app/lib/engagement/validation.ts',
        'app/hooks/use-stored-state.ts',
        'app/context/toast-context.tsx',
        'app/components/error-boundary.tsx',
        'app/components/spec-rows.tsx',
        'app/compare/compare-breadcrumb.tsx',
      ],
      thresholds: {
        lines: 85,
        functions: 85,
        branches: 85,
        statements: 85,
      },
    },
  },
});
