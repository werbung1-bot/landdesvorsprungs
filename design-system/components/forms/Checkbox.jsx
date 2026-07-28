import React from "react";

/** Square checkbox — newsletter consent, multi-select filters. */
export function Checkbox({ label, description, checked = false, onChange, disabled = false, id, style, ...rest }) {
  const uid = React.useMemo(() => id || "cb-" + Math.random().toString(36).slice(2, 7), [id]);
  return (
    <label
      htmlFor={uid}
      style={{ display: "flex", gap: "var(--space-4)", alignItems: description ? "flex-start" : "center", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}
    >
      <input id={uid} type="checkbox" checked={checked} onChange={onChange} disabled={disabled} {...rest} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} />
      <span
        aria-hidden="true"
        style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          width: 18, height: 18, flex: "0 0 auto", marginTop: description ? 2 : 0,
          borderRadius: "var(--radius-xs)",
          border: `1px solid ${checked ? "var(--ink-900)" : "var(--border-subtle)"}`,
          background: checked ? "var(--ink-900)" : "var(--surface-card)",
          color: "var(--paper-000)", fontSize: 12, lineHeight: 1,
          transition: "var(--transition-control)",
        }}
      >
        {checked ? "✓" : ""}
      </span>
      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", color: "var(--text-body)" }}>{label}</span>
        {description && <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", color: "var(--text-muted)" }}>{description}</span>}
      </span>
    </label>
  );
}
