const { EpisodeCard, SectionHeading, Button, IconButton, Badge, MediaFrame, Tabs, PullQuote } = window.LDV;

function PodcastScreen() {
  const [playing, setPlaying] = React.useState(null);
  const [tab, setTab] = React.useState("folgen");
  const current = window.EPISODES.find((e) => e.number === playing);
  return (
    <main>
      <section style={{ background: "var(--surface-inverse)", color: "var(--text-inverse)", padding: "var(--space-12) 0 var(--space-11)" }}>
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8)", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "var(--space-11)", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
            <span className="lv-kicker" style={{ color: "var(--rot-400)" }}>Der Podcast</span>
            <h1 style={{ fontSize: "var(--size-72)", color: "var(--text-inverse)" }}>Vorsprung<br />im Gespräch</h1>
            <p className="lv-lead" style={{ color: "var(--text-inverse-muted)", maxWidth: 520 }}>
              20 bis 30 Minuten mit CMOs, Innovation-Leadern, KI-Entwickler:innen und Digital-Signage-Expert:innen aus Österreich. Alle zwei Wochen, donnerstags.
            </p>
            <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", flexWrap: "wrap" }}>
              <Button variant="inverse" iconLeft={<window.LDV.Icon name="play" size={16} />} onClick={() => setPlaying(12)}>Aktuelle Folge</Button>
              <Badge tone="inverse" style={{ border: "1px solid rgba(255,255,255,0.22)" }}>Spotify</Badge>
              <Badge tone="inverse" style={{ border: "1px solid rgba(255,255,255,0.22)" }}>Apple Podcasts</Badge>
              <Badge tone="inverse" style={{ border: "1px solid rgba(255,255,255,0.22)" }}>YouTube</Badge>
            </div>
          </div>
          <MediaFrame ratio="1 / 1" tone="dark" label="Podcast-Artwork" style={{ border: "1px solid var(--border-inverse)" }} />
        </div>
      </section>

      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-11) var(--space-8) var(--space-12)" }}>
        <SectionHeading kicker="Alle Folgen" title="Episoden"
          description="Aus jeder Folge entstehen Video-Snacks für LinkedIn, YouTube Shorts und TikTok."
          action={<Button variant="link">Gast werden</Button>} />
        <div style={{ margin: "var(--space-8) 0 var(--space-7)" }}>
          <Tabs variant="pill" value={tab} onChange={setTab} items={[{ value: "folgen", label: "Alle" }, { value: "retail", label: "Retail" }, { value: "tourismus", label: "Tourismus" }]} />
        </div>
        <div>
          {window.EPISODES.map((e) => (
            <EpisodeCard key={e.number} {...e} playing={playing === e.number} onPlay={() => setPlaying(playing === e.number ? null : e.number)} />
          ))}
          {[9, 8, 7].map((n, i) => (
            <EpisodeCard key={n} number={n} title={["Wie viel Screen braucht ein Hotel?", "Vom Plakat zum Datenpunkt", "Signage in der Werkshalle"][i]}
              guest={["Lena Wimmer", "Thomas Aigner", "Bernd Steiner"][i]} role={["Hoteldirektorin, Kitzbühel", "Head of Retail Media", "Werksleiter, Steyr"][i]}
              duration={["22 Min.", "28 Min.", "25 Min."][i]} date={["20. Juni", "13. Juni", "06. Juni"][i]}
              playing={playing === n} onPlay={() => setPlaying(playing === n ? null : n)} />
          ))}
        </div>
        <div style={{ marginTop: "var(--space-10)", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "var(--space-10)", alignItems: "center" }}>
          <PullQuote quote="Wir haben Screens gekauft und Content vergessen. Beim zweiten Versuch war es umgekehrt." attribution="Lena Wimmer" role="Hoteldirektorin, Kitzbühel" />
          <MediaFrame ratio="16 / 9" label="Video-Snack · 0:42" overlay={
            <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--protect-bottom)" }}>
              <IconButton icon="play" label="Snack abspielen" variant="solid" round size="lg" />
            </span>} />
        </div>
      </section>

      {/* Player */}
      {current && (
        <div style={{ position: "sticky", bottom: 0, zIndex: 40, background: "var(--surface-inverse)", borderTop: "1px solid var(--border-inverse)" }}>
          <div style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-5) var(--space-8)", display: "flex", alignItems: "center", gap: "var(--space-6)" }}>
            <IconButton icon="pause" label="Pause" variant="inverse" round onClick={() => setPlaying(null)} />
            <div style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 240 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-14)", fontWeight: 700, color: "var(--text-inverse)" }}>{current.title}</span>
              <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-12)", color: "var(--text-inverse-muted)" }}>Folge {current.number} · {current.guest}</span>
            </div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", color: "var(--text-inverse-muted)" }}>04:12</span>
              <div style={{ flex: 1, height: 3, background: "rgba(255,255,255,0.16)", borderRadius: 2 }}>
                <div style={{ width: "18%", height: 3, background: "var(--rot-500)", borderRadius: 2 }} />
              </div>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", color: "var(--text-inverse-muted)" }}>{current.duration}</span>
            </div>
            <IconButton icon="download" label="Herunterladen" variant="inverse" />
          </div>
        </div>
      )}
    </main>
  );
}

Object.assign(window, { PodcastScreen });
