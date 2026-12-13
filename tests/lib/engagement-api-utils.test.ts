// Filename: tests/lib/engagement-api-utils.test.ts
// Version: v0.13.56

import { getClientIp, readJsonBody } from '@/lib/engagement/api-utils';

function jsonRequest(body: BodyInit | null, headers: Record<string, string> = {}) {
  return new Request('https://router.appti.cn/api/test', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body,
  });
}

describe('readJsonBody', () => {
  it('拒绝非 JSON 内容类型', async () => {
    const request = new Request('https://router.appti.cn/api/test', {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      body: '{}',
    });
    await expect(readJsonBody(request)).rejects.toMatchObject({ code: 'invalid_request' });
  });

  it('声明长度超限时直接拒绝', async () => {
    const request = jsonRequest('{"ok":true}', { 'content-length': '9999' });
    await expect(readJsonBody(request)).rejects.toMatchObject({ code: 'payload_too_large' });
  });

  it('无 Content-Length 的超大分块请求也会被拦截', async () => {
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode('{"data":"'));
        controller.enqueue(encoder.encode('x'.repeat(5000)));
        controller.close();
      },
    });
    const init: RequestInit & { duplex: 'half' } = {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: stream,
      duplex: 'half',
    };
    const request = new Request('https://router.appti.cn/api/test', init);
    await expect(readJsonBody(request)).rejects.toMatchObject({ code: 'payload_too_large' });
  });

  it('合法 JSON 正常解析', async () => {
    await expect(readJsonBody(jsonRequest('{"action":"like"}'))).resolves.toEqual({
      action: 'like',
    });
  });
});

describe('getClientIp', () => {
  it('优先使用 x-real-ip，其次取转发链尾地址', () => {
    const real = new Request('https://router.appti.cn/', {
      headers: { 'x-real-ip': '10.0.0.8', 'x-forwarded-for': '1.1.1.1, 2.2.2.2' },
    });
    expect(getClientIp(real)).toBe('10.0.0.8');

    const forwarded = new Request('https://router.appti.cn/', {
      headers: { 'x-forwarded-for': '1.1.1.1, 2.2.2.2' },
    });
    expect(getClientIp(forwarded)).toBe('2.2.2.2');
  });

  it('缺少代理头时返回 unknown', () => {
    expect(getClientIp(new Request('https://router.appti.cn/'))).toBe('unknown');
  });
});
