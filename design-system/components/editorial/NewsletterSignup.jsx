import React from "react";
import { Button } from "../core/Button.jsx";

/** „Der Vorsprung-Brief" signup block — inline in feeds, footers and article ends. */
export function NewsletterSignup({
  kicker = "Der Vorsprung-Brief",
  title = "Wöchentlich: KI & Digital Signage in Österreich",
  description = "Ein Briefing, sieben Minuten Lesezeit, jeden Donnerstag. Kostenlos, jederzeit kündbar.",
  tone = "dark",
  onSubmit,
  submitted = false,
  style,
  ...rest
}) {
  const dark = tone === "dark";
  const [email, setEmail] = React.useState("");
  const [focus, setFocus] = React.useState(false);
  return (
    <section
      {...rest}
      style={{
        display: "flex", flexDirection: "column", gap: "var(--space-6)",
        background: dark ? "var(--surface-inverse)" : "var(--surface-sunken)",
        border: dark ? "none" : "1px solid var(--border-hairline)",
        borderRadius: "var(--radius-card)", padding: "var(--space-9)",
        ...style,
      }}
    >
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-12)", fontWeight: "var(--weight-medium)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: dark ? "var(--rot-400)" : "var(--text-accent)" }}>{kicker}</span>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-31)", fontWeight: "var(--weight-black)", letterSpacing: "var(--tracking-tightest)", lineHeight: "var(--leading-snug)", color: dark ? "var(--text-inverse)" : "var(--text-strong)", margin: 0, maxWidth: 560 }}>{title}</h3>
      <p style={{ fontFamily: "var(--font-serif)", fontSize: "var(--size-16)", lineHeight: "var(--leading-relaxed)", color: dark ? "var(--text-inverse-muted)" : "var(--text-secondary)", margin: 0, maxWidth: 520 }}>{description}</p>
      {submitted ? (
        <p style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-14)", color: dark ? "var(--paper-050)" : "var(--status-success-fg)", margin: 0 }}>
          Danke — bitte bestätigen Sie die E-Mail in Ihrem Postfach.
        </p>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); onSubmit && onSubmit(email); }}
          style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", maxWidth: 520 }}
        >
          <input
            type="email"
            required
            placeholder="ihre@firma.at"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setFocus(false)}
            style={{
              flex: "1 1 240px", minWidth: 0, padding: "11px var(--space-5)",
              fontFamily: "var(--font-ui)", fontSize: "var(--size-14)",
              color: dark ? "var(--paper-050)" : "var(--text-body)",
              background: dark ? "rgba(255,255,255,0.06)" : "var(--surface-card)",
              border: `1px solid ${focus ? (dark ? "var(--paper-050)" : "var(--ink-900)") : dark ? "rgba(255,255,255,0.22)" : "var(--border-subtle)"}`,
              borderRadius: "var(--radius-control)", outline: "none",
              transition: "var(--transition-control)",
            }}
          />
          <Button type="submit" variant={dark ? "inverse" : "primary"}>Abonnieren</Button>
        </form>
      )}
    </section>
  );
}
