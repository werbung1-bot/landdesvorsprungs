const { SectionHeading, ArticleCard, Tabs, Tag, Select, Button } = window.LDV;

function ThemenScreen({ onOpenArticle, filter, setFilter }) {
  const [sort, setSort] = React.useState("neu");
  const [tab, setTab] = React.useState("artikel");
  const list = filter === "Alle Themen" ? window.ARTICLES : window.ARTICLES.filter((a) => a.topic === filter);
  const shown = sort === "neu" ? list : [...list].reverse();
  return (
    <main style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-10) var(--space-8) var(--space-12)" }}>
      <SectionHeading kicker="Das Magazin" title="Wissens-Hub"
        description="Case Studies, Marktanalysen, Interviews und Trendberichte — übersetzt in wirtschaftlichen Nutzen." />
      <div style={{ marginTop: "var(--space-9)" }}>
        <Tabs value={tab} onChange={setTab} items={[
          { value: "artikel", label: "Artikel", count: window.ARTICLES.length },
          { value: "reports", label: "Reports & Whitepaper", count: 4 },
          { value: "interviews", label: "Interviews", count: 9 },
        ]} />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--space-8)", margin: "var(--space-7) 0 var(--space-9)", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
          {window.TOPICS.map((t) => <Tag key={t} label={t} active={t === filter} onClick={() => setFilter(t)} />)}
        </div>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} options={[{ value: "neu", label: "Neueste zuerst" }, { value: "alt", label: "Älteste zuerst" }]} style={{ width: 200 }} />
      </div>
      {tab === "artikel" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-10) var(--space-9)" }}>
          {shown.map((a) => <ArticleCard key={a.id} {...a} onClick={() => onOpenArticle(a)} />)}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)", padding: "var(--space-10) 0", borderTop: "1px solid var(--border-hairline)" }}>
          <p className="lv-lead">In dieser Ansicht liegen noch keine Inhalte vor — die Rubrik wurde im Briefing genannt, aber nicht ausgearbeitet.</p>
          <Button variant="secondary" size="sm" onClick={() => setTab("artikel")}>Zurück zu den Artikeln</Button>
        </div>
      )}
    </main>
  );
}

Object.assign(window, { ThemenScreen });
