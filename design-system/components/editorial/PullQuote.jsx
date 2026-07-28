import React from "react";

/** Pull quote inside long-form articles and interviews. */
export function PullQuote({ quote, attribution, role, tone = "light", style, ...rest }) {
  const dark = tone === "dark";
  return (
    <figure
      {...rest}
      style={{
        display: "flex", flexDirection: "column", gap: "var(--space-5)",
        borderTop: `var(--rule-weight-strong) solid ${dark ? "var(--paper-050)" : "var(--border-accent)"}`,
        paddingTop: "var(--space-6)", margin: 0,
        ...style,
      }}
    >
      <blockquote style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "var(--size-31)", fontWeight: "var(--weight-bold)", letterSpacing: "var(--tracking-tightest)", lineHeight: "var(--leading-snug)", color: dark ? "var(--text-inverse)" : "var(--text-strong)", textWrap: "pretty" }}>
        „{quote}“
      </blockquote>
      {(attribution || role) && (
        <figcaption style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-12)", letterSpacing: "var(--tracking-wide)", textTransform: "uppercase", color: dark ? "var(--text-inverse-muted)" : "var(--text-muted)" }}>
          {attribution}{role ? ` — ${role}` : ""}
        </figcaption>
      )}
    </figure>
  );
}
