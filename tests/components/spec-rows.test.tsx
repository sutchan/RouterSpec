// @vitest-environment jsdom
// Filename: tests/components/spec-rows.test.tsx
// Version: v0.13.25

import { act, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import routersData from '../../data/routers.json';
import type { RouterSpec } from '@/lib/types/router';
import { getSpecRows } from '@/components/spec-rows';

const router = routersData[0] as unknown as RouterSpec;
const t = (key: string) => key;
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

describe('getSpecRows', () => {
  it('桌面与移动视图共用同一份 16 行定义', () => {
    const rows = getSpecRows(router, t);
    expect(rows).toHaveLength(16);
    expect(rows[0].label).toBe('spec.brand');
    expect(rows[15].label).toBe('spec.features');
    expect(rows.filter((row) => row.highlight).map((row) => row.label)).toEqual([
      'spec.wifiStandard',
    ]);
  });

  it('协议与特性渲染为标签节点', () => {
    const rows = getSpecRows(router, t);
    const protocols = rows.find((row) => row.label === 'spec.protocols');
    expect(typeof protocols?.value).toBe('object');

    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => root.render(protocols?.value as ReactNode));
    expect(container.querySelectorAll('span').length).toBe(router.protocols.length);
    act(() => root.unmount());
    container.remove();
  });
});
