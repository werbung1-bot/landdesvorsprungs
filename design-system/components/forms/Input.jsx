import React from "react";

/** Single-line text field with label, hint and error states. */
export function Input({
  label,
  hint,
  error,
  type = "text",
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  id,
  prefix = null,
  suffix = null,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const uid = React.useMemo(() => id || "in-" + Math.random().toString(36).slice(2, 7), [id]);
  const borderColor = error ? "var(--rot-500)" : focus ? "var(--ink-900)" : "var(--border-subtle)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", ...style }}>
      {label && (
        <label htmlFor={uid} style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>
          {label}
          {required && <span style={{ color: "var(--rot-500)", marginLeft: 3 }}>*</span>}
        </label>
      )}
      <div
        style={{
          display: "flex", alignItems: "center", gap: "var(--space-3)",
          background: disabled ? "var(--surface-disabled)" : "var(--surface-card)",
          border: `1px solid ${borderColor}`,
          borderRadius: "var(--radius-control)",
          padding: "0 var(--space-4)",
          boxShadow: focus ? (error ? "var(--shadow-focus-danger)" : "var(--shadow-focus)") : "none",
          transition: "var(--transition-control)",
        }}
      >
        {prefix}
        <input
          id={uid}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...rest}
          style={{
            flex: 1, border: "none", outline: "none", background: "transparent",
            fontFamily: "var(--font-ui)", fontSize: "var(--size-14)",
            color: "var(--text-body)", padding: "10px 0", minWidth: 0,
          }}
        />
        {suffix}
      </div>
      {(hint || error) && (
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", color: error ? "var(--status-danger-fg)" : "var(--text-muted)" }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
