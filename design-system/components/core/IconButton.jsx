import React from "react";
import { Icon } from "./Icon.jsx";

const SIZES = { sm: 30, md: 38, lg: 46 };

/** Square icon-only control: toolbar actions, player controls, close buttons. */
export function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "md",
  round = false,
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const px = SIZES[size] || SIZES.md;
  const skins = {
    ghost: { background: hover ? "var(--surface-hover)" : "transparent", color: "var(--text-body)", border: "1px solid transparent" },
    outline: { background: hover ? "var(--ink-900)" : "transparent", color: hover ? "var(--paper-050)" : "var(--ink-900)", border: "1px solid var(--border-subtle)" },
    solid: { background: hover ? "var(--rot-600)" : "var(--rot-500)", color: "#fff", border: "1px solid transparent" },
    inverse: { background: hover ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.08)", color: "var(--paper-050)", border: "1px solid rgba(255,255,255,0.18)" },
  };
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: px, height: px,
        borderRadius: round ? "var(--radius-pill)" : "var(--radius-control)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.42 : 1,
        transition: "var(--transition-control)",
        ...skins[variant],
        ...style,
      }}
    >
      {typeof icon === "string" ? <Icon name={icon} size={size === "sm" ? 15 : size === "lg" ? 20 : 17} /> : icon}
    </button>
  );
}
