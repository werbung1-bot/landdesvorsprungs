import React from "react";

const useInteract = () => {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  return { hover, press, bind: {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => { setHover(false); setPress(false); },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
  } };
};

const SIZES = {
  sm: { padding: "6px 12px", fontSize: "var(--size-13)", gap: "6px", minHeight: 30 },
  md: { padding: "9px 18px", fontSize: "var(--size-14)", gap: "8px", minHeight: 38 },
  lg: { padding: "13px 26px", fontSize: "var(--size-16)", gap: "10px", minHeight: 48 },
};

/** Primary action control. Square-ish (3px), display type, no gradients. */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  onClick,
  type = "button",
  style,
  children,
  ...rest
}) {
  const { hover, press, bind } = useInteract();
  const s = SIZES[size] || SIZES.md;

  const skins = {
    primary: {
      background: press ? "var(--rot-700)" : hover ? "var(--rot-600)" : "var(--rot-500)",
      color: "var(--text-on-accent)", border: "1px solid transparent",
    },
    secondary: {
      background: hover ? "var(--ink-900)" : "transparent",
      color: hover ? "var(--paper-050)" : "var(--ink-900)",
      border: "1px solid var(--ink-900)",
    },
    ghost: {
      background: press ? "var(--surface-press)" : hover ? "var(--surface-hover)" : "transparent",
      color: "var(--text-body)", border: "1px solid transparent",
    },
    inverse: {
      background: press ? "var(--paper-200)" : hover ? "var(--paper-000)" : "var(--paper-050)",
      color: "var(--ink-900)", border: "1px solid transparent",
    },
    link: {
      background: "transparent", color: hover ? "var(--rot-600)" : "var(--rot-500)",
      border: "1px solid transparent", padding: 0, minHeight: 0,
      textDecoration: "underline", textDecorationThickness: 1, textUnderlineOffset: 3,
    },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      {...bind}
      {...rest}
      style={{
        display: fullWidth ? "flex" : "inline-flex",
        width: fullWidth ? "100%" : undefined,
        alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-display)",
        fontWeight: "var(--weight-semibold)",
        letterSpacing: "-0.005em",
        lineHeight: 1,
        borderRadius: "var(--radius-control)",
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "var(--transition-control)",
        transform: press && !disabled && variant !== "link" ? "scale(var(--press-scale))" : "none",
        opacity: disabled ? 0.42 : 1,
        padding: s.padding, fontSize: s.fontSize, gap: s.gap, minHeight: s.minHeight,
        ...skins[variant],
        ...style,
      }}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
