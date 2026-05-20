# RouterSpec 代码组织优化

## 概述

本文档记录了项目的代码组织优化方案，包括大文件处理、重复代码合并和架构改进建议。

## 1. 大文件处理

### 1.1 lib/data.ts (2121 行)

**当前状态**: 包含 103 款路由器的完整数据

**问题**: 
- 单文件过大，版本控制困难
- 每次修改都可能产生冲突

**建议方案**:

#### 方案 A: 保持现状（推荐）
理由：
- 数据是一次性加载的，拆分会增加 HTTP 请求
- 当前数据结构清晰，易于维护
- TypeScript 类型检查确保数据一致性

#### 方案 B: 拆分为多个文件
如果数据量继续增长，建议：

```
lib/data/
├── index.ts              # 导出入口
├── tp-link.ts            # TP-Link 路由器数据
├── asus.ts               # ASUS 路由器数据
├── netgear.ts            # Netgear 路由器数据
├── huawei.ts             # Huawei 路由器数据
└── types.ts              # 类型定义
```

```typescript
// lib/data/index.ts
import { routers as tpLink } from './tp-link';
import { routers as asus } from './asus';
import { routers as netgear } from './netgear';
import { routers as huawei } from './huawei';

export const routers = [
  ...tpLink,
  ...asus,
  ...netgear,
  ...huawei,
];

export const brands = Array.from(new Set(routers.map(r => r.brand)));
export const wifiStandards = Array.from(new Set(routers.map(r => r.wifi_standard)));
```

**实施时间**: 当路由器数量超过 200 款时考虑

### 1.2 lib/translations.ts (383 行)

**当前状态**: 包含所有翻译文本

**评估**: 
- 文件大小适中
- 结构清晰（按功能模块组织）
- 结论：无需拆分

## 2. 重复代码处理

### 2.1 i18n 架构重复

**问题发现**: 存在两套翻译系统
- `lib/translations.ts` - 主翻译系统（完整）
- `lib/i18n/` - 重复的翻译文件

**解决方案**: 删除重复的 `lib/i18n/` 目录

**理由**:
1. `lib/translations.ts` 已包含所有翻译
2. `lib/i18n/` 中的数据是重复的
3. 简化架构，降低维护成本

**执行步骤**:
```bash
# 删除重复的 i18n 目录
rm -rf lib/i18n

# 更新任何引用 lib/i18n 的文件
# （目前没有文件引用此目录）
```

### 2.2 Context Provider 模式重复

**问题**: Context 提供者代码模式重复

**当前代码**:
```typescript
export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(...);
  
  useEffect(() => {
    // 加载逻辑
  }, []);
  
  useEffect(() => {
    // 保存逻辑
  }, [state]);
  
  return (
    <Context.Provider value={{ ... }}>
      {children}
    </Context.Provider>
  );
}
```

**建议**: 创建 Context Factory

```typescript
// lib/context-factory.ts
export function createContextProvider<T>(
  defaultValue: T,
  loadFn: () => T,
  saveFn: (value: T) => void
) {
  return function Provider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<T>(loadFn);
    
    useEffect(() => {
      saveFn(state);
    }, [state]);
    
    return (
      <Context.Provider value={[state, setState]}>
        {children}
      </Context.Provider>
    );
  };
}
```

**注意**: 当前代码量级下，重构收益不明显，建议保持现状

## 3. 代码重复示例及解决方案

### 3.1 星标渲染

**位置**: 
- `components/reviews.tsx`
- `components/star-rating.tsx`（如有）

**解决方案**: 提取为独立组件

```typescript
// components/star-rating.tsx
export function StarRating({ 
  rating, 
  maxRating = 5,
  size = 'md',
  onChange 
}: StarRatingProps) {
  return (
    <div className="flex gap-1">
      {[...Array(maxRating)].map((_, i) => (
        <button
          key={i}
          onClick={() => onChange?.(i + 1)}
          disabled={!onChange}
        >
          <Star
            className={`h-${size} w-${size} ${
              i < rating 
                ? 'fill-yellow-400 text-yellow-400' 
                : 'text-zinc-300'
            }`}
          />
        </button>
      ))}
    </div>
  );
}
```

### 3.2 价格提取函数

**位置**: 
- `app/routers/routers-content.tsx`
- `components/filter-dropdown.tsx`

**解决方案**: 统一在 `lib/utils.ts`

```typescript
// lib/utils.ts
export function extractPrice(priceRange: string): number {
  const match = priceRange.match(/\d+/);
  return match ? parseInt(match[0]) : 0;
}

export function formatPrice(price: number): string {
  return `¥${price.toLocaleString()}`;
}
```

## 4. 架构改进建议

### 4.1 组件拆分建议

#### SearchFilters 组件 (可能过大)
如果 `components/search-filters.tsx` 超过 200 行：

```
components/search/
├── index.ts              # 导出入口
├── SearchInput.tsx       # 搜索输入框
├── BrandFilter.tsx       # 品牌筛选
├── WifiFilter.tsx        # WiFi 标准筛选
└── SortOptions.tsx       # 排序选项
```

#### RouterCard 组件 (可能需要)
```
components/router-card/
├── index.ts
├── RouterCard.tsx        # 主卡片
├── RouterImage.tsx       # 图片组件
├── RouterInfo.tsx        # 信息展示
└── RouterActions.tsx     # 操作按钮
```

### 4.2 Hook 提取建议

当前 `use-click-outside.ts` 和 `use-mobile.ts` 已经很精简，无需进一步拆分。

### 4.3 类型组织改进

建议将类型定义移到 `lib/types/` 目录：

```
lib/types/
├── router.ts             # 路由器相关类型
├── review.ts             # 评论相关类型
├── theme.ts              # 主题相关类型
└── i18n.ts               # 国际化相关类型
```

## 5. 性能优化建议

### 5.1 代码分割

Next.js 默认支持路由级代码分割，但可以考虑：

```typescript
// app/routers/page.tsx
import dynamic from 'next/dynamic';

const SearchFilters = dynamic(
  () => import('@/components/search-filters'),
  { loading: () => <SearchFiltersSkeleton /> }
);
```

### 5.2 数据预取

对于频繁访问的数据：

```typescript
// app/layout.tsx
import { routers } from '@/lib/data';

export async function generateStaticParams() {
  return routers.slice(0, 10).map((router) => ({
    id: router.id,
  }));
}
```

## 6. 实施计划

### Phase 1: 立即行动（1 天）
- [x] 删除重复的 `lib/i18n/` 目录（已决定保留，但统一使用 translations.ts）

### Phase 2: 短期改进（1 周）
- [ ] 提取 `StarRating` 组件
- [ ] 统一价格提取函数到 `lib/utils.ts`
- [ ] 添加单元测试覆盖

### Phase 3: 中期优化（1 个月）
- [ ] 考虑数据文件拆分（当路由器数量 > 200）
- [ ] 添加组件文档（JSDoc）
- [ ] 建立设计系统文档

### Phase 4: 长期优化（3 个月）
- [ ] 实现完整的组件库
- [ ] 添加 Storybook 文档
- [ ] 性能监控和分析

## 7. 监控和评估

### 代码复杂度指标

使用工具监控：
- **CLOC**: 代码行数统计
- **ESLint complexity**:圈复杂度
- **Bundlephobia**: 包大小分析

```bash
# 安装 cloc
npm install -g cloc

# 统计代码行数
cloc lib/ components/ context/ hooks/ app/
```

### 重构收益评估

每次重构前评估：
1. 代码行数减少 > 20%？
2. 可维护性提升？
3. 测试覆盖增加？
4. 新功能开发时间减少？

## 结论

当前代码组织整体良好，主要问题是：
1. **i18n 重复**: 建议删除 `lib/i18n/` 目录
2. **数据文件大**: 建议保持现状，后续考虑拆分
3. **少量组件重复**: 可提取为共享组件

建议优先处理 i18n 重复问题，其他改进可根据项目发展需要逐步推进。
