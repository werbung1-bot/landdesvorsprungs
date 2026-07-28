import React from "react";
import { Badge } from "../core/Badge.jsx";
import { Button } from "../core/Button.jsx";

/** Netzwerk event: date plate, format, city, seats and registration action. */
export function EventCard({ day, month, title, format = "Roundtable", city, time, seats, status = "open", onRegister, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const full = status === "full";
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: "grid", gridTemplateColumns: "84px 1fr auto", alignItems: "center", gap: "var(--space-7)",
        background: "var(--surface-card)", border: "1px solid var(--border-hairline)",
        borderRadius: "var(--radius-card)", padding: "var(--space-6)",
        boxShadow: hover ? "var(--shadow-2)" : "none", transition: "var(--transition-lift)",
        ...style,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "var(--ink-900)", color: "var(--paper-050)", borderRadius: "var(--radius-xs)", padding: "var(--space-4) 0" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-31)", fontWeight: "var(--weight-black)", lineHeight: 1, letterSpacing: "var(--tracking-tightest)" }}>{day}</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", marginTop: 4 }}>{month}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <Badge tone={format === "Digital" ? "data" : "accentSoft"}>{format}</Badge>
          {full && <Badge tone="neutral">Ausgebucht</Badge>}
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-21)", fontWeight: "var(--weight-bold)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)" }}>{title}</span>
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", color: "var(--text-muted)" }}>
          {[city, time, seats].filter(Boolean).join(" · ")}
        </span>
      </div>
      <Button variant={full ? "ghost" : "secondary"} disabled={full} onClick={onRegister}>
        {full ? "Warteliste" : "Platz sichern"}
      </Button>
    </div>
  );
}
