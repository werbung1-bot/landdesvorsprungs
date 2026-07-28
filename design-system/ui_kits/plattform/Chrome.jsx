const LDV = window.LandDesVorsprungsDesignSystem_44837b;

const ARTICLES = [
  { id: "a1", topic: "Retail & Handel", title: "Wenn der Screen den Preis kennt", standfirst: "In Salzburg entscheidet seit März ein Modell, welches Angebot wann auf welcher Fläche läuft — Wetter, Lagerstand und Tageszeit fließen ein.", author: "Miriam Hofer", date: "18. Juli 2026", readingTime: "9 Min." },
  { id: "a2", topic: "Tourismus & Gastronomie", title: "Besucherlenkung im Zillertal", standfirst: "Dynamische Displays verteilen Gäste über den Tag statt über die Saison.", author: "David Ritter", date: "14. Juli 2026", readingTime: "6 Min." },
  { id: "a3", topic: "Smart City & Industrie", title: "Linz testet Echtzeit-Bürgerinfo", standfirst: "34 Stadtflächen, ein Datenmodell, zwei Sprachen.", author: "Anna Zeiler", date: "09. Juli 2026", readingTime: "4 Min." },
  { id: "a4", topic: "KI-Strategie", title: "Die drei Fragen vor jedem Signage-Projekt", standfirst: "Wer entscheidet über den Inhalt, wenn niemand mehr Inhalte plant?", author: "Miriam Hofer", date: "04. Juli 2026", readingTime: "7 Min." },
  { id: "a5", topic: "Retail & Handel", title: "Wie ein Tiroler Möbelhaus 40 % Planungszeit sparte", standfirst: "Aus 12 Filialkalendern wurde ein Regelwerk.", author: "David Ritter", date: "28. Juni 2026", readingTime: "8 Min." },
  { id: "a6", topic: "Digital Signage", title: "Screens-as-a-Service: die Rechnung dahinter", standfirst: "Was Betreiber wirklich zahlen — und was sie dafür bekommen.", author: "Anna Zeiler", date: "21. Juni 2026", readingTime: "11 Min." },
];

const EPISODES = [
  { number: 12, title: "Screens, die mitdenken", guest: "Katrin Berger", role: "CMO, Interspar", duration: "26 Min.", date: "11. Juli" },
  { number: 11, title: "KI im Tourismusbüro", guest: "Georg Pichler", role: "Innovation Lead, Tirol Werbung", duration: "24 Min.", date: "04. Juli" },
  { number: 10, title: "Datenschutz am Display", guest: "Dr. Eva Marek", role: "Juristin, WKO", duration: "31 Min.", date: "27. Juni" },
];

const EVENTS = [
  { day: "18", month: "Sep", title: "Vorsprung-Lunch Wien", format: "Lunch", city: "Wien", time: "12:00–14:00", seats: "6 Plätze frei" },
  { day: "02", month: "Okt", title: "Roundtable: KI im Tourismus", format: "Digital", city: "Online", time: "16:00–17:00", seats: "unbegrenzt" },
  { day: "15", month: "Okt", title: "Vorsprung-Abend Linz", format: "Abend-Event", city: "Linz", time: "18:30–21:00", status: "full" },
  { day: "06", month: "Nov", title: "Roundtable: Signage-ROI", format: "Digital", city: "Online", time: "16:00–17:00", seats: "unbegrenzt" },
];

const TOPICS = ["Alle Themen", "Retail & Handel", "Tourismus & Gastronomie", "Smart City & Industrie", "KI-Strategie", "Digital Signage"];

function Wordmark({ tone = "light", size = 17 }) {
  const dark = tone === "dark";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ display: "flex", flexDirection: "column", width: 8, height: size * 2.1 }}>
        <i style={{ flex: 1, background: "var(--rot-500)" }} />
        <i style={{ flex: 1, background: dark ? "var(--paper-050)" : "#fff", borderLeft: dark ? "none" : "1px solid var(--border-hairline)", borderRight: dark ? "none" : "1px solid var(--border-hairline)" }} />
        <i style={{ flex: 1, background: "var(--rot-500)" }} />
      </div>
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.035em", fontSize: size, lineHeight: 1.02, color: dark ? "var(--paper-050)" : "var(--text-strong)" }}>
        Land des<br />Vorsprungs
      </span>
    </div>
  );
}

function SiteHeader({ current, onNavigate }) {
  const { Button, IconButton } = LDV;
  const nav = [
    { id: "home", label: "Start" },
    { id: "themen", label: "Magazin" },
    { id: "podcast", label: "Podcast" },
    { id: "netzwerk", label: "Netzwerk" },
  ];
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 30, background: "rgba(251,250,248,0.92)", backdropFilter: "var(--blur-panel)", borderBottom: "1px solid var(--border-hairline)" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8)", height: "var(--header-height)", display: "flex", alignItems: "center", gap: "var(--space-9)" }}>
        <button onClick={() => onNavigate("home")} style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0 }}><Wordmark /></button>
        <nav style={{ display: "flex", gap: "var(--space-7)", flex: 1 }}>
          {nav.map((n) => (
            <button key={n.id} onClick={() => onNavigate(n.id)}
              style={{ border: "none", background: "transparent", cursor: "pointer", padding: "6px 0",
                fontFamily: "var(--font-display)", fontSize: "var(--size-14)",
                fontWeight: current === n.id ? 700 : 500,
                color: current === n.id ? "var(--text-strong)" : "var(--text-secondary)",
                borderBottom: `2px solid ${current === n.id ? "var(--rot-500)" : "transparent"}` }}>
              {n.label}
            </button>
          ))}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
          <IconButton icon="search" label="Suchen" />
          <Button size="sm" onClick={() => onNavigate("netzwerk")}>Newsletter</Button>
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  const cols = [
    { h: "Magazin", items: ["Retail & Handel", "Tourismus", "Smart City", "Reports"] },
    { h: "Podcast", items: ["Alle Folgen", "Gast werden", "Spotify", "Apple Podcasts"] },
    { h: "Netzwerk", items: ["Der Vorsprung-Brief", "Roundtables", "LinkedIn-Community", "Partner werden"] },
    { h: "Medium", items: ["Über uns", "Mediadaten", "Impressum", "Datenschutz"] },
  ];
  return (
    <footer style={{ background: "var(--surface-inverse)", color: "var(--text-inverse)", padding: "var(--space-12) 0 var(--space-9)" }}>
      <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(4, 1fr)", gap: "var(--space-9)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
            <Wordmark tone="dark" />
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "var(--size-14)", lineHeight: "var(--leading-relaxed)", color: "var(--text-inverse-muted)", maxWidth: 260 }}>
              Das Medium &amp; Netzwerk für die visuelle und digitale Zukunft der österreichischen Wirtschaft.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h} style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--rot-400)" }}>{c.h}</span>
              {c.items.map((i) => (
                <a key={i} href="#" style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", color: "var(--text-inverse-muted)", textDecoration: "none" }}>{i}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--border-inverse)", marginTop: "var(--space-10)", paddingTop: "var(--space-6)", display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-wide)", textTransform: "uppercase", color: "rgba(255,255,255,0.42)" }}>
          <span>© 2026 Land des Vorsprungs · Wien</span>
          <span>Unabhängig · Österreich</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { LDV, ARTICLES, EPISODES, EVENTS, TOPICS, Wordmark, SiteHeader, SiteFooter });
