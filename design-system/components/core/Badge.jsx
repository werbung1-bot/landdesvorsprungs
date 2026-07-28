import React from "react";

const TONES = {
  neutral: { background: "var(--ink-100)", color: "var(--ink-700)", border: "var(--ink-200)" },
  accent: { background: "var(--surface-accent)", color: "#fff", border: "transparent" },
  accentSoft: { background: "var(--surface-accent-soft)", color: "var(--rot-700)", border: "var(--rot-200)" },
  data: { background: "var(--status-info-bg)", color: "var(--status-info-fg)", border: "transparent" },
  success: { background: "var(--status-success-bg)", color: "var(--status-success-fg)", border: "transparent" },
  warning: { background: "var(--status-warning-bg)", color: "var(--status-warning-fg)", border: "transparent" },
  inverse: { background: "var(--ink-900)", color: "var(--paper-050)", border: "transparent" },
};

/** Small status/label marker. Mono type, uppercase, pill or square. */
export function Badge({ tone = "neutral", shape = "square", uppercase = true, style, children, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span
      {...rest}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        fontFamily: "var(--font-mono)", fontSize: "var(--size-11)",
        fontWeight: "var(--weight-medium)", letterSpacing: "var(--tracking-caps)",
        textTransform: uppercase ? "uppercase" : "none",
        padding: "3px 7px", lineHeight: 1.25,
        borderRadius: shape === "pill" ? "var(--radius-pill)" : "var(--radius-xs)",
        background: t.background, color: t.color, border: `1px solid ${t.border}`,
        ...style,
      }}
    >
      {children}
    </span>
  );
}
