import React from "react";

interface JsonLdProps {
  data: Record<string, unknown> | null | undefined;
}

export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}
