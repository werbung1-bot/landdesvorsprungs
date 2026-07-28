import React from "react";

/** Radio option, one per exclusive choice (e.g. Zielgruppe on signup). */
export function Radio({ label, description, checked = false, name, value, onChange, disabled = false, id, style, ...rest }) {
  const uid = React.useMemo(() => id || "rd-" + Math.random().toString(36).slice(2, 7), [id]);
  return (
    <label htmlFor={uid} style={{ display: "flex", gap: "var(--space-4)", alignItems: description ? "flex-start" : "center", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}>
      <input id={uid} type="radio" name={name} value={value} checked={checked} onChange={onChange} disabled={disabled} {...rest} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} />
      <span
        aria-hidden="true"
        style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          width: 18, height: 18, flex: "0 0 auto", marginTop: description ? 2 : 0,
          borderRadius: "var(--radius-pill)",
          border: `1px solid ${checked ? "var(--rot-500)" : "var(--border-subtle)"}`,
          background: "var(--surface-card)", transition: "var(--transition-control)",
        }}
      >
        <span style={{ width: 9, height: 9, borderRadius: "var(--radius-pill)", background: checked ? "var(--rot-500)" : "transparent" }} />
      </span>
      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", color: "var(--text-body)" }}>{label}</span>
        {description && <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", color: "var(--text-muted)" }}>{description}</span>}
      </span>
    </label>
  );
}
