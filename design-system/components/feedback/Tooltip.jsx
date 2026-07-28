import React from "react";

/** Hover label on dark ink, for icon-only controls and data points. */
export function Tooltip({ label, placement = "top", children, style, ...rest }) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: { bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    bottom: { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    left: { right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" },
    right: { left: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" },
  }[placement];
  return (
    <span
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      {...rest}
      style={{ position: "relative", display: "inline-flex", ...style }}
    >
      {children}
      <span
        role="tooltip"
        style={{
          position: "absolute", zIndex: 40, whiteSpace: "nowrap", pointerEvents: "none",
          padding: "5px 9px", borderRadius: "var(--radius-xs)",
          background: "var(--ink-900)", color: "var(--paper-050)",
          fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", lineHeight: 1.3,
          opacity: show ? 1 : 0,
          transition: `opacity var(--duration-fast) var(--ease-standard)`,
          ...pos,
        }}
      >
        {label}
      </span>
    </span>
  );
}
