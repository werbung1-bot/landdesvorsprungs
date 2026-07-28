import React from "react";

/** Binary toggle — newsletter frequency, dark signage preview, consent settings. */
export function Switch({ label, checked = false, onChange, disabled = false, id, style, ...rest }) {
  const uid = React.useMemo(() => id || "sw-" + Math.random().toString(36).slice(2, 7), [id]);
  return (
    <label htmlFor={uid} style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-4)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1, ...style }}>
      <input id={uid} type="checkbox" role="switch" checked={checked} onChange={onChange} disabled={disabled} {...rest} style={{ position: "absolute", opacity: 0, width: 1, height: 1 }} />
      <span
        aria-hidden="true"
        style={{
          position: "relative", width: 40, height: 22, flex: "0 0 auto",
          borderRadius: "var(--radius-pill)",
          background: checked ? "var(--rot-500)" : "var(--ink-300)",
          transition: "background-color var(--duration-fast) var(--ease-standard)",
        }}
      >
        <span
          style={{
            position: "absolute", top: 3, left: checked ? 21 : 3,
            width: 16, height: 16, borderRadius: "var(--radius-pill)",
            background: "var(--paper-000)", boxShadow: "var(--shadow-1)",
            transition: "left var(--duration-fast) var(--ease-standard)",
          }}
        />
      </span>
      {label && <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", color: "var(--text-body)" }}>{label}</span>}
    </label>
  );
}
