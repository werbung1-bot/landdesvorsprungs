import React from "react";

/**
 * Lucide glyph wrapper. Renders <i data-lucide> and asks the Lucide UMD script
 * (loaded from CDN by the host page) to swap it for an SVG.
 */
export function Icon({ name, size = 18, strokeWidth = 1.75, color = "currentColor", style, ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.lucide && ref.current) {
      try { window.lucide.createIcons({ nameAttr: "data-lucide", root: ref.current.parentNode }); } catch (e) { /* noop */ }
    }
  });
  return (
    <i
      ref={ref}
      data-lucide={name}
      aria-hidden="true"
      {...rest}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: size, height: size, flex: "0 0 auto",
        color,
        "--lucide-stroke": strokeWidth,
        strokeWidth,
        ...style,
      }}
    />
  );
}
