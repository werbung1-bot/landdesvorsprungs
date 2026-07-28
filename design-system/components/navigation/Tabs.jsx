import React from "react";

/** Underline tab bar — section switching within Magazin, Podcast, Netzwerk views. */
export function Tabs({ items = [], value, onChange, variant = "underline", style, ...rest }) {
  const active = value ?? (items[0] && (items[0].value || items[0]));
  return (
    <div
      role="tablist"
      {...rest}
      style={{
        display: "flex", gap: variant === "underline" ? "var(--space-7)" : "var(--space-2)",
        borderBottom: variant === "underline" ? "1px solid var(--border-hairline)" : "none",
        ...style,
      }}
    >
      {items.map((raw) => {
        const it = typeof raw === "string" ? { value: raw, label: raw } : raw;
        const on = it.value === active;
        return (
          <button
            key={it.value}
            role="tab"
            aria-selected={on}
            onClick={() => onChange && onChange(it.value)}
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              fontFamily: "var(--font-display)", fontSize: "var(--size-14)",
              fontWeight: on ? "var(--weight-bold)" : "var(--weight-medium)",
              color: on ? "var(--text-strong)" : "var(--text-muted)",
              background: variant === "pill" ? (on ? "var(--ink-900)" : "transparent") : "transparent",
              border: variant === "pill" ? "1px solid var(--border-subtle)" : "none",
              borderRadius: variant === "pill" ? "var(--radius-pill)" : 0,
              padding: variant === "pill" ? "7px 15px" : "0 0 var(--space-4)",
              marginBottom: variant === "underline" ? -1 : 0,
              borderBottom: variant === "underline" ? `2px solid ${on ? "var(--rot-500)" : "transparent"}` : undefined,
              cursor: "pointer", transition: "var(--transition-control)",
            }}
          >
            {it.label}
            {it.count != null && (
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", color: "var(--text-faint)" }}>{it.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
