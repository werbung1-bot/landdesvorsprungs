import React from "react";

/** Section opener: mono kicker + display headline + optional trailing action. */
export function SectionHeading({ kicker, title, description, action, tone = "light", rule = true, style, ...rest }) {
  const inverse = tone === "dark";
  return (
    <div {...rest} style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)", ...style }}>
      {rule && <div style={{ borderTop: `var(--rule-weight-strong) solid ${inverse ? "var(--paper-050)" : "var(--border-strong)"}` }} />}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "var(--space-8)", flexWrap: "wrap" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", maxWidth: 720 }}>
          {kicker && (
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-12)", fontWeight: "var(--weight-medium)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--text-accent)" }}>{kicker}</span>
          )}
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-31)", fontWeight: "var(--weight-black)", letterSpacing: "var(--tracking-tightest)", lineHeight: "var(--leading-snug)", color: inverse ? "var(--text-inverse)" : "var(--text-strong)", margin: 0 }}>{title}</h2>
          {description && (
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "var(--size-18)", lineHeight: "var(--leading-relaxed)", color: inverse ? "var(--text-inverse-muted)" : "var(--text-secondary)", margin: 0 }}>{description}</p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
}
