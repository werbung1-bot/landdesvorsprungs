import React from "react";

/** Generic surface container: hairline border, 5px radius, optional hover lift. */
export function Card({ tone = "default", padding = "var(--space-7)", interactive = false, as = "div", style, children, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const Comp = as;
  const tones = {
    default: { background: "var(--surface-card)", border: "1px solid var(--border-hairline)", color: "var(--text-body)" },
    sunken: { background: "var(--surface-sunken)", border: "1px solid var(--border-hairline)", color: "var(--text-body)" },
    inverse: { background: "var(--surface-inverse)", border: "1px solid var(--border-inverse)", color: "var(--text-inverse)" },
    accent: { background: "var(--surface-accent)", border: "1px solid transparent", color: "#fff" },
    outline: { background: "transparent", border: "1px solid var(--border-subtle)", color: "var(--text-body)" },
  };
  return (
    <Comp
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        borderRadius: "var(--radius-card)",
        padding,
        transition: "var(--transition-lift)",
        boxShadow: interactive && hover ? "var(--shadow-3)" : "var(--shadow-none)",
        transform: interactive && hover ? "translateY(var(--hover-lift))" : "none",
        cursor: interactive ? "pointer" : undefined,
        ...tones[tone],
        ...style,
      }}
    >
      {children}
    </Comp>
  );
}
