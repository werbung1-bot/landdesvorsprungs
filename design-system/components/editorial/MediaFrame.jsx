import React from "react";

/**
 * Image area for editorial content. Renders the supplied image, or a labelled
 * placeholder plate when no asset exists yet (the brand has no stock library).
 */
export function MediaFrame({ src, alt = "", label = "Bildfläche", ratio = "16 / 9", tone = "sunken", overlay = null, style, ...rest }) {
  const bg = tone === "dark" ? "var(--ink-800)" : tone === "accent" ? "var(--rot-500)" : "var(--surface-sunken)";
  return (
    <div
      {...rest}
      style={{
        position: "relative", aspectRatio: ratio, width: "100%", overflow: "hidden",
        background: bg, borderRadius: "var(--radius-media)",
        border: tone === "sunken" ? "1px solid var(--border-hairline)" : "none",
        display: "flex", alignItems: "center", justifyContent: "center",
        ...style,
      }}
    >
      {src ? (
        <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: tone === "sunken" ? "var(--text-faint)" : "rgba(255,255,255,0.72)" }}>{label}</span>
      )}
      {overlay}
    </div>
  );
}
