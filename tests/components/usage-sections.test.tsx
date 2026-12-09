// @vitest-environment jsdom
// Filename: tests/components/usage-sections.test.tsx
// Version: v0.13.36

import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Search } from 'lucide-react';
import { GuideSection, FaqList } from '../../app/usage/usage-sections';
import { TranslationProvider } from '../../app/context/translation-context';
import { localeStorage } from '../../app/lib/storage';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

beforeEach(() => {
  localeStorage.save('zh');
});

let container: HTMLDivElement | null = null;
let root: Root | null = null;

function render(node: ReactNode) {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root?.render(<TranslationProvider>{node}</TranslationProvider>));
}

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  container = null;
  root = null;
});

describe('usage guide sections', () => {
  it('按声明的条目数渲染并输出语义化锚点', () => {
    render(
      <GuideSection
        id="usage-browse"
        sectionKey="browse"
        icon={Search}
        tone="brand"
        itemCount={5}
      />,
    );

    const section = container?.querySelector('#usage-browse');
    expect(section).not.toBeNull();
    expect(section?.querySelectorAll('#usage-browse-list li')).toHaveLength(5);
    expect(container?.querySelector('#usage-browse-item-3')?.textContent).toContain('排序');
    expect(container?.querySelector('#usage-browse-tip')).not.toBeNull();
  });

  it('FAQ 使用 details/summary 并保留逐条定位 id', () => {
    render(<FaqList count={6} />);

    expect(container?.querySelectorAll('#usage-faq-list details')).toHaveLength(6);
    expect(container?.querySelector('#usage-faq-1')).not.toBeNull();
    expect(container?.querySelector('#usage-faq-6-answer')?.textContent).toContain('GitHub');
  });
});
