import React from "react";

/** Multi-line text field — pitch forms, event registration notes. */
export function Textarea({ label, hint, error, rows = 4, placeholder, value, onChange, disabled = false, id, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = React.useMemo(() => id || "ta-" + Math.random().toString(36).slice(2, 7), [id]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", ...style }}>
      {label && <label htmlFor={uid} style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{label}</label>}
      <textarea
        id={uid}
        rows={rows}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        {...rest}
        style={{
          fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", lineHeight: "var(--leading-normal)",
          color: "var(--text-body)", padding: "10px var(--space-4)", resize: "vertical",
          background: disabled ? "var(--surface-disabled)" : "var(--surface-card)",
          border: `1px solid ${error ? "var(--rot-500)" : focus ? "var(--ink-900)" : "var(--border-subtle)"}`,
          borderRadius: "var(--radius-control)", outline: "none",
          boxShadow: focus ? "var(--shadow-focus)" : "none", transition: "var(--transition-control)",
        }}
      />
      {(hint || error) && <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", color: error ? "var(--status-danger-fg)" : "var(--text-muted)" }}>{error || hint}</span>}
    </div>
  );
}
