import type { ReactNode } from "react";

function Svg({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

// Simple, generic icons (not brand-accurate) to avoid dependency on icon fonts.
export function IconForLabel({ label }: { label: string }): ReactNode {
  const key = String(label || "").toLowerCase();

  if (key.includes("github"))
    return (
      <Svg d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.33 1.08 2.9.82.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.55 9.55 0 0 1 12 6.8c.85 0 1.71.12 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.93.68 1.88v2.79c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    );

  if (key.includes("linkedin"))
    return (
      <Svg d="M6.5 6.5h-2v14h2v-14zM5.5 3.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM20.5 20.5h-2v-7.2c0-1.7-.6-2.8-2.1-2.8-1.1 0-1.8.8-2.1 1.5-.1.3-.1.7-.1 1.1v7.4h-2s.03-12 0-13.2h2v1.9c.3-.9 1.4-2.1 3.3-2.1 2.4 0 4.2 1.6 4.2 5v7.4z" />
    );

  if (key.includes("blog") || key.includes("site") || key.includes("portfolio"))
    return (
      <Svg d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v10h16V7H4zm2 2h6v2H6V9zm0 4h10v2H6v-2z" />
    );

  if (key.includes("twitter") || key === "x")
    return (
      <Svg d="M18.9 2H21l-6.6 7.5L22 22h-6l-4.7-6.1L6 22H3.9l7.1-8.1L2 2h6l4.3 5.6L18.9 2zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20z" />
    );

  if (key.includes("email") || key.includes("mail"))
    return (
      <Svg d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2v.2l8 5 8-5V8H4zm16 2.3-8 5-8-5V16h16v-5.7z" />
    );

  return <span>{String(label || "?").slice(0, 1).toUpperCase()}</span>;
}
