import React from "react";

/** Modal dialog: event registration, whitepaper gate, media pitch form. */
export function Dialog({ open = true, title, description, onClose, footer, width = 520, children, style, ...rest }) {
  if (!open) return null;
  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: "absolute", inset: 0, zIndex: 60,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "var(--scrim)", backdropFilter: "blur(2px)", padding: "var(--space-8)",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        {...rest}
        style={{
          width: "100%", maxWidth: width,
          background: "var(--surface-card)", color: "var(--text-body)",
          border: "1px solid var(--border-hairline)", borderRadius: "var(--radius-dialog)",
          boxShadow: "var(--shadow-4)", padding: "var(--space-8)",
          display: "flex", flexDirection: "column", gap: "var(--space-6)",
          ...style,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-5)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", flex: 1 }}>
            {title && <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-25)", fontWeight: "var(--weight-black)", letterSpacing: "var(--tracking-tightest)", color: "var(--text-strong)", margin: 0 }}>{title}</h3>}
            {description && <p style={{ fontFamily: "var(--font-serif)", fontSize: "var(--size-16)", lineHeight: "var(--leading-relaxed)", color: "var(--text-secondary)", margin: 0 }}>{description}</p>}
          </div>
          {onClose && (
            <button onClick={onClose} aria-label="Schließen" style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: 18, lineHeight: 1, color: "var(--text-muted)", padding: 4 }}>✕</button>
          )}
        </div>
        {children}
        {footer && <div style={{ display: "flex", justifyContent: "flex-end", gap: "var(--space-4)", paddingTop: "var(--space-2)" }}>{footer}</div>}
      </div>
    </div>
  );
}
