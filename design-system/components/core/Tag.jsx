import React from "react";

/** Topic chip: filters and article taxonomy (Retail, Tourismus, Smart City …). */
export function Tag({ label, active = false, interactive = true, onClick, style, children, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const Comp = interactive ? "button" : "span";
  return (
    <Comp
      type={interactive ? "button" : undefined}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        fontFamily: "var(--font-ui)", fontSize: "var(--size-13)",
        fontWeight: "var(--weight-medium)", lineHeight: 1,
        padding: "7px 13px", borderRadius: "var(--radius-chip)",
        cursor: interactive ? "pointer" : "default",
        transition: "var(--transition-control)",
        background: active ? "var(--ink-900)" : hover && interactive ? "var(--surface-hover)" : "transparent",
        color: active ? "var(--paper-050)" : "var(--text-secondary)",
        border: `1px solid ${active ? "var(--ink-900)" : "var(--border-subtle)"}`,
        ...style,
      }}
    >
      {label || children}
    </Comp>
  );
}
