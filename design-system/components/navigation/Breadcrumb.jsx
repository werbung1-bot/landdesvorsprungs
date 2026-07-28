import React from "react";

/** Slash-separated breadcrumb trail for article and report pages. */
export function Breadcrumb({ items = [], style, ...rest }) {
  return (
    <nav
      aria-label="Breadcrumb"
      {...rest}
      style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontFamily: "var(--font-mono)", fontSize: "var(--size-12)", letterSpacing: "var(--tracking-wide)", textTransform: "uppercase", ...style }}
    >
      {items.map((raw, i) => {
        const it = typeof raw === "string" ? { label: raw } : raw;
        const last = i === items.length - 1;
        return (
          <React.Fragment key={it.label + i}>
            {last || !it.href ? (
              <span style={{ color: last ? "var(--text-strong)" : "var(--text-muted)" }}>{it.label}</span>
            ) : (
              <a href={it.href} style={{ color: "var(--text-muted)", textDecoration: "none" }}>{it.label}</a>
            )}
            {!last && <span aria-hidden="true" style={{ color: "var(--ink-300)" }}>/</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
