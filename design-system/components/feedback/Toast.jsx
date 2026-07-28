import React from "react";

const TONES = {
  neutral: { bar: "var(--ink-900)", fg: "var(--text-strong)" },
  success: { bar: "var(--gruen-500)", fg: "var(--text-strong)" },
  danger: { bar: "var(--rot-500)", fg: "var(--text-strong)" },
  info: { bar: "var(--blau-500)", fg: "var(--text-strong)" },
};

/** Transient confirmation, e.g. "Newsletter bestätigt" after signup. */
export function Toast({ title, message, tone = "neutral", onClose, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <div
      role="status"
      {...rest}
      style={{
        display: "flex", alignItems: "flex-start", gap: "var(--space-5)",
        minWidth: 300, maxWidth: 420, padding: "var(--space-5) var(--space-6)",
        background: "var(--surface-card)", borderRadius: "var(--radius-md)",
        border: "1px solid var(--border-hairline)", borderLeft: `3px solid ${t.bar}`,
        boxShadow: "var(--shadow-3)",
        ...style,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-14)", fontWeight: "var(--weight-bold)", color: t.fg }}>{title}</span>
        {message && <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", color: "var(--text-muted)", lineHeight: "var(--leading-normal)" }}>{message}</span>}
      </div>
      {onClose && <button onClick={onClose} aria-label="Schließen" style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--text-faint)", fontSize: 14, padding: 0 }}>✕</button>}
    </div>
  );
}
