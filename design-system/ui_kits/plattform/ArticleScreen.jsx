const { Breadcrumb, MediaFrame, PullQuote, StatBlock, Tag, Badge, ArticleCard, NewsletterSignup, IconButton, Tooltip, SectionHeading } = window.LDV;

function ArticleScreen({ article, onOpenArticle, onNavigate }) {
  const a = article || window.ARTICLES[0];
  return (
    <main>
      <article style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-9) var(--space-8) var(--space-11)" }}>
        <Breadcrumb items={[{ label: "Magazin", href: "#" }, { label: a.topic, href: "#" }, { label: "Case Study" }]} />
        <div style={{ maxWidth: "var(--container-narrow)", margin: "var(--space-8) 0 var(--space-8)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
            <span className="lv-kicker">{a.topic}</span>
            <Badge tone="neutral">Case Study</Badge>
          </div>
          <h1 style={{ fontSize: "var(--size-58)" }}>{a.title}</h1>
          <p className="lv-lead" style={{ marginTop: "var(--space-6)" }}>{a.standfirst}</p>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-5)", marginTop: "var(--space-7)", paddingTop: "var(--space-5)", borderTop: "1px solid var(--border-hairline)" }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-wide)", textTransform: "uppercase", color: "var(--text-muted)" }}>
              {a.author} · {a.date} · {a.readingTime}
            </span>
            <div style={{ flex: 1 }} />
            <Tooltip label="Merken"><IconButton icon="bookmark" label="Merken" variant="outline" size="sm" /></Tooltip>
            <Tooltip label="Auf LinkedIn teilen"><IconButton icon="share-2" label="Teilen" variant="outline" size="sm" /></Tooltip>
          </div>
        </div>

        <MediaFrame ratio="16 / 7" label={`Bildfläche · ${a.topic}`} />
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", color: "var(--text-faint)", marginTop: "var(--space-4)", letterSpacing: "var(--tracking-wide)" }}>
          BILDUNTERSCHRIFT · Kein Bildmaterial geliefert
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "var(--container-narrow) 1fr", gap: "var(--space-11)", marginTop: "var(--space-10)" }}>
          <div className="lv-prose">
            <p>Seit März entscheidet in einer Salzburger Filiale kein Mensch mehr, welches Angebot auf welchem Screen erscheint. Ein Modell wertet Lagerstand, Wetterprognose und Frequenzdaten aus und spielt die Fläche in Viertelstundenschritten neu aus.</p>
            <p>Der Aufwand liegt nicht in der Technik. „Die Screens hingen längst", sagt die Marketingleitung. Die Arbeit lag darin, Verantwortung neu zu verteilen: Wer haftet für einen Preis, den niemand freigegeben hat?</p>
            <PullQuote quote="Ein Screen ohne Daten ist ein Plakat mit Stromrechnung." attribution="Katrin Berger" role="CMO, Interspar" style={{ margin: "var(--space-9) 0" }} />
            <p>Die Antwort des Hauses ist ein Regelwerk statt eines Freigabeprozesses: Preisspannen, Sperrzeiten und Sortimentsgrenzen sind gesetzt, innerhalb dieser Grenzen entscheidet das Modell allein. Vier Wochen Testbetrieb, danach der Rollout auf zwölf Standorte.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)", margin: "var(--space-9) 0", padding: "var(--space-8) 0", borderTop: "2px solid var(--border-strong)", borderBottom: "1px solid var(--border-hairline)" }}>
              <StatBlock value="12" label="Filialen nach dem Rollout im Juni." source="Platzhalterwert" />
              <StatBlock value="40" unit="%" label="weniger Planungszeit im Marketing." source="Platzhalterwert" />
            </div>
            <p>Offen bleibt die Frage der Messbarkeit. Umsatzeffekte lassen sich in einem Lebensmittelmarkt schwer isolieren — der Betrieb rechnet daher intern mit gesparter Arbeitszeit, nicht mit Mehrumsatz.</p>
            <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap", marginTop: "var(--space-9)" }}>
              <Tag label="Retail & Handel" interactive={false} />
              <Tag label="POS" interactive={false} />
              <Tag label="Preisautomatisierung" interactive={false} />
            </div>
          </div>
          <aside style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>
            <div style={{ borderTop: "2px solid var(--border-strong)", paddingTop: "var(--space-5)" }}>
              <span className="lv-kicker" style={{ color: "var(--text-muted)" }}>Weiterlesen</span>
            </div>
            {window.ARTICLES.slice(1, 4).map((x) => (
              <div key={x.id} style={{ borderBottom: "1px solid var(--border-hairline)", paddingBottom: "var(--space-6)" }}>
                <ArticleCard layout="row" {...x} standfirst={undefined} onClick={() => onOpenArticle(x)} />
              </div>
            ))}
          </aside>
        </div>
      </article>
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8) var(--space-12)" }}>
        <NewsletterSignup tone="light" title="Diesen Fall vertieft im Vorsprung-Brief" description="Donnerstags: was hinter den Projekten steckt, die es in kein Pressefoto schaffen." onSubmit={() => onNavigate("netzwerk")} />
      </section>
    </main>
  );
}

Object.assign(window, { ArticleScreen });
