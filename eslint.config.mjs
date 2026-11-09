import { defineConfig } from 'eslint/config';
import next from 'eslint-config-next';

// 临时脚本与产物不参与 lint，避免门禁假红
export default defineConfig([
  {
    ignores: [
      '.next/**',
      '.tmp/**',
      'reports/**',
      'coverage/**',
      'playwright-report/**',
      'test-results/**',
      'public/data/**',
      'node_modules/**',
    ],
  },
  {
    // 不再全局关闭 react-hooks/set-state-in-effect；挂载初始化逐处行内豁免，其余场景降级为警告
    extends: [...next],
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
]);
