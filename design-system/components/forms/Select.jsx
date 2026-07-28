import React from "react";

/** Native select styled to match Input; used for sorting and topic filters. */
export function Select({ label, hint, options = [], value, onChange, disabled = false, id, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = React.useMemo(() => id || "se-" + Math.random().toString(36).slice(2, 7), [id]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", ...style }}>
      {label && <label htmlFor={uid} style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{label}</label>}
      <div style={{ position: "relative", display: "flex" }}>
        <select
          id={uid}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...rest}
          style={{
            appearance: "none", WebkitAppearance: "none", width: "100%",
            fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", color: "var(--text-body)",
            padding: "10px var(--space-9) 10px var(--space-4)",
            background: disabled ? "var(--surface-disabled)" : "var(--surface-card)",
            border: `1px solid ${focus ? "var(--ink-900)" : "var(--border-subtle)"}`,
            borderRadius: "var(--radius-control)", outline: "none",
            boxShadow: focus ? "var(--shadow-focus)" : "none", transition: "var(--transition-control)",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {options.map((o) => {
            const opt = typeof o === "string" ? { value: o, label: o } : o;
            return <option key={opt.value} value={opt.value}>{opt.label}</option>;
          })}
        </select>
        <span aria-hidden="true" style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--text-muted)" }}>▾</span>
      </div>
      {hint && <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", color: "var(--text-muted)" }}>{hint}</span>}
    </div>
  );
}
