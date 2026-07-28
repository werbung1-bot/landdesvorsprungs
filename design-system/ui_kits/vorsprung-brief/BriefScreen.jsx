const { Badge, Button, MediaFrame } = window.LandDesVorsprungsDesignSystem_44837b;

const S = {
  wrap: { background: "var(--paper-100)", padding: "32px 0", minHeight: "100%" },
  sheet: { width: 640, margin: "0 auto", background: "var(--surface-card)", border: "1px solid var(--border-hairline)" },
  pad: { padding: "28px 36px" },
  kicker: { fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-accent)" },
  meta: { fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-muted)" },
  h: { fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-strong)", lineHeight: 1.12 },
  prose: { fontFamily: "var(--font-serif)", fontSize: 16, lineHeight: 1.62, color: "var(--text-body)" },
  rule: { borderTop: "2px solid var(--border-strong)" },
  hair: { borderTop: "1px solid var(--border-hairline)" },
};

function Wordmark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 8, height: 34 }}>
        <i style={{ flex: 1, background: "var(--rot-500)" }} /><i style={{ flex: 1, background: "#fff" }} /><i style={{ flex: 1, background: "var(--rot-500)" }} />
      </div>
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.035em", fontSize: 15, lineHeight: 1.02, color: "var(--paper-050)" }}>Land des<br />Vorsprungs</span>
    </div>
  );
}

function BriefScreen() {
  const items = [
    { k: "01 · Retail", t: "Interspar Salzburg lässt Preise vom Modell ausspielen", b: "Zwölf Filialen nach vier Wochen Test. Was das Marketing dafür abgegeben hat." },
    { k: "02 · Tourismus", t: "Zillertal verteilt Gäste per Display über den Tag", b: "Besucherlenkung statt Saisonverlängerung — mit erstaunlich einfachen Regeln." },
    { k: "03 · Zahl der Woche", t: "38 % planen KI-gesteuerte Screens bis 2027", b: "Aber nur 12 % haben Budget dafür freigegeben. (Platzhalterwerte)" },
  ];
  return (
    <div style={S.wrap}>
      <div style={S.sheet}>
        <div style={{ background: "var(--surface-inverse)", padding: "22px 36px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Wordmark />
          <span style={{ ...S.meta, color: "rgba(255,255,255,0.56)" }}>Ausgabe 31 · 23. Juli 2026</span>
        </div>

        <div style={{ ...S.pad, display: "flex", flexDirection: "column", gap: 14 }}>
          <span style={S.kicker}>Der Vorsprung-Brief</span>
          <h1 style={{ ...S.h, fontSize: 34, margin: 0 }}>Wenn der Screen den Preis kennt</h1>
          <p style={{ ...S.prose, fontSize: 18, color: "var(--text-secondary)" }}>
            Guten Morgen, diese Woche: automatisierte Preisflächen im Handel, Besucherlenkung im Zillertal und drei Termine, die sich lohnen. Lesezeit: 7 Minuten.
          </p>
        </div>

        <div style={{ padding: "0 36px 28px" }}>
          <MediaFrame ratio="16 / 8" label="Bildfläche · Aufmacher" />
        </div>

        <div style={{ padding: "0 36px" }}>
          <div style={S.rule} />
          <div style={{ padding: "18px 0 6px", ...S.kicker }}>Drei Dinge</div>
          {items.map((i, n) => (
            <div key={i.t} style={{ ...S.hair, padding: "18px 0", display: "flex", flexDirection: "column", gap: 8 }}>
              <span style={S.meta}>{i.k}</span>
              <a href="#" style={{ ...S.h, fontSize: 21, textDecoration: "none" }}>{i.t}</a>
              <p style={{ ...S.prose, margin: 0 }}>{i.b}</p>
              <a href="#" style={{ fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 600, color: "var(--rot-500)", textDecoration: "underline", textUnderlineOffset: 3 }}>Weiterlesen →</a>
            </div>
          ))}
        </div>

        <div style={{ margin: "10px 36px 28px", background: "var(--surface-sunken)", border: "1px solid var(--border-hairline)", padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Badge tone="data">Digital</Badge>
            <span style={S.meta}>02. Oktober · 16:00</span>
          </div>
          <span style={{ ...S.h, fontSize: 21 }}>Roundtable: KI im Tourismus</span>
          <p style={{ ...S.prose, margin: 0, fontSize: 15 }}>Eine Stunde, vier Gäste, keine Folien. Für Anwender aus Hotellerie und Regionen.</p>
          <div><Button size="sm">Platz sichern</Button></div>
        </div>

        <div style={{ background: "var(--surface-inverse)", padding: "26px 36px", display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ ...S.kicker, color: "var(--rot-400)" }}>Weitersagen</span>
          <p style={{ fontFamily: "var(--font-serif)", fontSize: 15, lineHeight: 1.6, color: "var(--text-inverse-muted)", margin: 0 }}>
            Kennen Sie jemanden, der Screens betreibt und über KI nachdenkt? Leiten Sie diesen Brief weiter.
          </p>
          <div style={{ ...S.meta, color: "rgba(255,255,255,0.42)", marginTop: 10 }}>
            Land des Vorsprungs · Wien · <a href="#" style={{ color: "rgba(255,255,255,0.62)" }}>Abmelden</a> · <a href="#" style={{ color: "rgba(255,255,255,0.62)" }}>Impressum</a>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BriefScreen });
