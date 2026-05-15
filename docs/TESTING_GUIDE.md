# RouterSpec 测试指南

## 测试框架

本项目使用 **Vitest** 作为测试框架，配合 **Testing Library** 进行组件测试。

## 为什么选择 Vitest？

- **快速**: 基于 Vite，比 Jest 快 10 倍
- **现代**: 原生支持 ESM、TypeScript
- **兼容**: 与 Jest API 兼容，易于迁移
- **轻量**: 零配置，开箱即用

## 安装依赖

测试所需的依赖已在 `package.json` 中配置：

```json
{
  "devDependencies": {
    "@testing-library/jest-dom": "^6.4.0",
    "@testing-library/react": "^14.2.0",
    "@testing-library/user-event": "^14.5.0",
    "@vitest/coverage-v8": "^1.4.0",
    "jsdom": "^24.0.0",
    "vitest": "^1.4.0"
  }
}
```

## 运行测试

### 运行所有测试
```bash
npm run test
```

### 运行测试并监听变化
```bash
npm run test:watch
```

### 生成覆盖率报告
```bash
npm run test:coverage
```

### 运行特定测试文件
```bash
npm run test -- validation.test.ts
```

## 测试结构

```
tests/
├── setup.ts              # 测试环境配置
├── validation.test.ts    # 验证函数测试
├── storage.test.ts       # 存储函数测试
└── utils.test.ts         # 工具函数测试
```

## 测试规范

### 1. 文件命名
- 测试文件命名：`{module}.test.ts` 或 `{module}.spec.ts`
- 位置：与被测试文件同目录，或在 `tests/` 目录下

### 2. 描述结构
```typescript
describe('ModuleName', () => {
  describe('functionName', () => {
    it('should do something specific', () => {
      // 测试代码
    });
  });
});
```

### 3. 断言风格
```typescript
expect(value).toBe(expected);
expect(value).toEqual(expected);
expect(() => fn()).toThrow();
```

## 测试示例

### 验证函数测试
```typescript
import { validateReviewInput } from '@/lib/validation';

describe('validateReviewInput', () => {
  it('should pass with valid input', () => {
    const input = {
      comment: 'Great router!',
      userName: 'John',
      rating: 5,
      routerId: 'tp-link-archer-be900'
    };
    
    const errors = validateReviewInput(input);
    expect(errors).toHaveLength(0);
  });
});
```

### 组件测试
```typescript
import { render, screen } from '@testing-library/react';
import { Reviews } from '@/components/reviews';

describe('Reviews Component', () => {
  it('should render review form', () => {
    render(<Reviews routerId="test-router" />);
    expect(screen.getByRole('form')).toBeInTheDocument();
  });
});
```

## 覆盖率目标

- **核心逻辑**: 90%+
- **验证函数**: 100%
- **存储函数**: 100%
- **组件**: 70%+

## CI/CD 集成

在 GitHub Actions 中运行测试：

```yaml
name: Test
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run test
```

## 最佳实践

1. **AAA 模式**: Arrange（准备）→ Act（执行）→ Assert（断言）
2. **单一职责**: 每个测试只验证一个功能点
3. **清晰的测试名**: 测试名应描述预期行为
4. **独立性**: 测试之间不应有依赖
5. **可重复**: 测试应能多次运行并得到相同结果

## 常见问题

### Q: 如何测试异步代码？
```typescript
it('should handle async operations', async () => {
  const result = await asyncFunction();
  expect(result).toBe(expected);
});
```

### Q: 如何测试 React Hooks？
使用 `@testing-library/react` 的 `renderHook`：
```typescript
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

it('should increment counter', () => {
  const { result } = renderHook(() => useCounter());
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});
```

### Q: 如何 mock 函数？
```typescript
import { vi } from 'vitest';

vi.mock('@/lib/storage', () => ({
  saveToStorage: vi.fn(),
  loadComparisonData: vi.fn(() => ({ selectedRouters: [] }))
}));
```

## 更多资源

- [Vitest 文档](https://vitest.dev/)
- [Testing Library 文档](https://testing-library.com/)
- [Vitest API 参考](https://vitest.dev/api/)
