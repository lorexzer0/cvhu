// Renders a JSON-LD <script>. Server component — safe to use anywhere.
// `data` is serialised once; never pass user-controlled data here without
// escaping (we only ever pass static, app-defined structured data).
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe inside a <script type="application/ld+json">;
      // we additionally neutralise "</" to avoid premature tag termination.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
