import React from "react";

/** Single data point from a report — big mono figure, short label, source line. */
export function StatBlock({ value, unit, label, source, tone = "light", align = "left", style, ...rest }) {
  const dark = tone === "dark";
  return (
    <div {...rest} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", textAlign: align, ...style }}>
      <span style={{ display: "flex", alignItems: "baseline", gap: 4, justifyContent: align === "center" ? "center" : "flex-start" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-47)", fontWeight: "var(--weight-black)", letterSpacing: "var(--tracking-tightest)", lineHeight: 1, color: dark ? "var(--text-inverse)" : "var(--text-strong)" }}>{value}</span>
        {unit && <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-21)", fontWeight: "var(--weight-bold)", color: "var(--text-accent)" }}>{unit}</span>}
      </span>
      <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", lineHeight: "var(--leading-normal)", color: dark ? "var(--text-inverse-muted)" : "var(--text-secondary)", maxWidth: 260 }}>{label}</span>
      {source && <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-wide)", color: dark ? "rgba(255,255,255,0.42)" : "var(--text-faint)" }}>{source}</span>}
    </div>
  );
}
