// Filename: app/components/json-ld/schema-utils.tsx
// Version: v0.13.56

// JSON-LD 中所有 `<` 统一转义，避免任意字符串提前闭合 script 标签
export function sanitizeForJsonLd(json: string): string {
  return json.replace(/</g, '\\u003c');
}

export function JsonLdScript({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeForJsonLd(JSON.stringify(schema)) }}
    />
  );
}
