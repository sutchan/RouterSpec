// Filename: app/global-error.tsx
// Version: v0.13.25

'use client';

import { useEffect } from 'react';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// 根布局级兜底：不依赖 layout 的 Provider 与外部样式，保证极端错误下仍可恢复
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('[RouterSpec global error]', error);
  }, [error]);

  return (
    <html lang="zh">
      <body
        style={{ margin: 0, fontFamily: 'sans-serif', background: '#09090b', color: '#fafafa' }}
      >
        <main
          id="global-error-page"
          style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px' }}
        >
          <div style={{ maxWidth: '480px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>页面暂时不可用</h1>
            <p style={{ fontSize: '14px', opacity: 0.75, marginBottom: '24px' }}>
              应用遇到意外错误。请重试；若持续出现，请稍后再访问。
            </p>
            <button
              id="global-error-retry"
              type="button"
              onClick={reset}
              style={{
                border: 0,
                borderRadius: '999px',
                padding: '10px 20px',
                background: '#fafafa',
                color: '#09090b',
                cursor: 'pointer',
              }}
            >
              重新加载
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
