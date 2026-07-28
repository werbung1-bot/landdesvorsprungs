const { SectionHeading, ArticleCard, EpisodeCard, StatBlock, NewsletterSignup, Button, Tag, Badge, MediaFrame } = window.LDV;

function HomeScreen({ onOpenArticle, onNavigate, filter, setFilter }) {
  const shown = filter === "Alle Themen" ? window.ARTICLES : window.ARTICLES.filter((a) => a.topic === filter);
  const lead = window.ARTICLES[0];
  return (
    <main>
      {/* Aufmacher */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-11) var(--space-8) var(--space-10)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-5)", marginBottom: "var(--space-8)" }}>
          <span className="lv-kicker">Ausgabe 07 · Juli 2026</span>
          <div style={{ flex: 1, borderTop: "1px solid var(--border-hairline)" }} />
          <Badge tone="accentSoft">Neuer Report</Badge>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: "var(--space-10)" }}>
          <ArticleCard layout="feature" {...lead} onClick={() => onOpenArticle(lead)} />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-7)", borderLeft: "1px solid var(--border-hairline)", paddingLeft: "var(--space-8)" }}>
            <span className="lv-kicker" style={{ color: "var(--text-muted)" }}>Aktuell</span>
            {window.ARTICLES.slice(1, 4).map((a) => (
              <div key={a.id} style={{ paddingBottom: "var(--space-6)", borderBottom: "1px solid var(--border-hairline)" }}>
                <ArticleCard layout="row" {...a} standfirst={undefined} onClick={() => onOpenArticle(a)} />
              </div>
            ))}
            <Button variant="link" onClick={() => onNavigate("themen")}>Alle Beiträge ansehen</Button>
          </div>
        </div>
      </section>

      {/* Schwerpunkte */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8) var(--space-12)" }}>
        <SectionHeading kicker="Schwerpunkte" title="Wo KI auf Screens trifft"
          description="Praxisnahe Case Studies aus Handel, Tourismus, Industrie und Verwaltung — mit Zahlen, Beteiligten und Kosten."
          action={<Button variant="secondary" size="sm" onClick={() => onNavigate("themen")}>Zum Magazin</Button>} />
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", margin: "var(--space-7) 0 var(--space-9)" }}>
          {window.TOPICS.map((t) => <Tag key={t} label={t} active={t === filter} onClick={() => setFilter(t)} />)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-9)" }}>
          {(shown.length ? shown : window.ARTICLES).slice(0, 3).map((a) => (
            <ArticleCard key={a.id} {...a} onClick={() => onOpenArticle(a)} />
          ))}
        </div>
      </section>

      {/* Datenband */}
      <section style={{ background: "var(--surface-inverse)", padding: "var(--space-11) 0" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8)" }}>
          <SectionHeading tone="dark" kicker="Signage-Report 2026" title="Der Stand am Standort Österreich"
            action={<Button variant="inverse" size="sm">Report laden</Button>} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-9)", marginTop: "var(--space-9)" }}>
            <StatBlock tone="dark" value="38" unit="%" label="der heimischen Händler planen KI-gesteuerte Screens bis 2027." source="Platzhalterwert" />
            <StatBlock tone="dark" value="1.240" label="Signage-Flächen im österreichischen Test-Panel." source="Platzhalterwert" />
            <StatBlock tone="dark" value="7" unit="Min." label="durchschnittliche Lesezeit des Vorsprung-Briefs." source="Platzhalterwert" />
            <StatBlock tone="dark" value="61" unit="%" label="sehen fehlendes Know-how als größte Hürde." source="Platzhalterwert" />
          </div>
        </div>
      </section>

      {/* Podcast-Teaser */}
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-12) var(--space-8)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "var(--space-10)", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
            <span className="lv-kicker">Vorsprung im Gespräch</span>
            <h2 style={{ fontSize: "var(--size-38)" }}>Die Stimmen des Wandels</h2>
            <p className="lv-lead" style={{ fontSize: "var(--size-18)" }}>20 bis 30 Minuten mit Entscheiderinnen, KI-Entwicklern und Signage-Profis aus Österreich.</p>
            <MediaFrame ratio="4 / 3" tone="dark" label="Podcast-Artwork" />
            <Button variant="secondary" onClick={() => onNavigate("podcast")}>Alle Folgen</Button>
          </div>
          <div>
            {window.EPISODES.map((e) => <EpisodeCard key={e.number} {...e} onPlay={() => onNavigate("podcast")} />)}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8) var(--space-12)" }}>
        <NewsletterSignup onSubmit={() => onNavigate("netzwerk")} />
      </section>
    </main>
  );
}

Object.assign(window, { HomeScreen });
