const { SectionHeading, EventCard, NewsletterSignup, Dialog, Toast, Button, Input, Select, Checkbox, Radio, Card, StatBlock, Tabs, Badge } = window.LDV;

function NetzwerkScreen() {
  const [dialog, setDialog] = React.useState(null);
  const [toast, setToast] = React.useState(false);
  const [rolle, setRolle] = React.useState("anwender");
  const [consent, setConsent] = React.useState(true);
  const [mode, setMode] = React.useState("alle");
  const events = mode === "alle" ? window.EVENTS : window.EVENTS.filter((e) => (mode === "digital" ? e.format === "Digital" : e.format !== "Digital"));
  return (
    <main style={{ position: "relative" }}>
      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "var(--space-10) var(--space-8) var(--space-9)" }}>
        <SectionHeading kicker="Das Netzwerk" title="Der B2B-Knotenpunkt"
          description="Die Brücke zwischen Angebot und Nachfrage: Newsletter, LinkedIn-Community und Formate in Wien, Linz, Salzburg, Graz und Innsbruck." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-9)", marginTop: "var(--space-9)" }}>
          <StatBlock value="2.400" label="Abonnent:innen des Vorsprung-Briefs." source="Platzhalterwert" />
          <StatBlock value="14" label="Roundtables und Lunches seit dem Start." source="Platzhalterwert" />
          <StatBlock value="5" label="Wirtschaftszentren mit eigenem Format." source="Wien, Linz, Salzburg, Graz, Innsbruck" />
        </div>
      </section>

      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8) var(--space-11)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "var(--space-10)", alignItems: "start" }}>
          <div>
            <SectionHeading kicker="Events & Formate" title="Nächste Termine"
              action={<Tabs variant="pill" value={mode} onChange={setMode} items={[{ value: "alle", label: "Alle" }, { value: "digital", label: "Digital" }, { value: "vorort", label: "Vor Ort" }]} />} />
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", marginTop: "var(--space-8)" }}>
              {events.map((e) => <EventCard key={e.title} {...e} onRegister={() => setDialog(e)} />)}
            </div>
          </div>
          <Card tone="sunken" padding="var(--space-8)" style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
            <span className="lv-kicker">Partner werden</span>
            <h3 style={{ fontSize: "var(--size-25)" }}>Sichtbar als Expertin, nicht als Werbefläche</h3>
            <p className="lv-prose" style={{ fontSize: "var(--size-16)" }}>
              Partner-Beiträge, Podcast-Auftritte und Event-Sponsoring — für Tech-Anbieter und Agenturen, die im österreichischen Markt Autorität aufbauen wollen.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
              <Input label="Firma" placeholder="Firmenname" />
              <Select label="Rolle im Markt" options={["Technologieanbieter", "Agentur", "Systemintegrator", "Sonstiges"]} />
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                <Radio name="rolle" label="Anwender" description="Handel, Tourismus, Industrie" checked={rolle === "anwender"} onChange={() => setRolle("anwender")} />
                <Radio name="rolle" label="Lösungsanbieter" description="Tech & Agenturen" checked={rolle === "anbieter"} onChange={() => setRolle("anbieter")} />
              </div>
              <Checkbox label="Mediadaten zusenden" description="PDF mit Reichweiten und Formaten." checked={consent} onChange={() => setConsent(!consent)} />
              <Button fullWidth onClick={() => setToast(true)}>Anfrage senden</Button>
            </div>
          </Card>
        </div>
      </section>

      <section style={{ maxWidth: "var(--container-max)", margin: "0 auto", padding: "0 var(--space-8) var(--space-12)" }}>
        <NewsletterSignup onSubmit={() => setToast(true)} />
      </section>

      <Dialog open={!!dialog} title="Platz sichern" description={dialog ? `${dialog.title} · ${dialog.day}. ${dialog.month} · ${dialog.time}` : ""}
        onClose={() => setDialog(null)}
        footer={<><Button variant="ghost" onClick={() => setDialog(null)}>Abbrechen</Button><Button onClick={() => { setDialog(null); setToast(true); }}>Anmelden</Button></>}>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
          <Input label="Name" placeholder="Vor- und Nachname" />
          <Input label="E-Mail" type="email" placeholder="ihre@firma.at" required />
          <Checkbox label="Teilnehmerliste vorab erhalten" checked={consent} onChange={() => setConsent(!consent)} />
        </div>
      </Dialog>

      {toast && (
        <div style={{ position: "fixed", right: 24, bottom: 24, zIndex: 70 }}>
          <Toast tone="success" title="Anmeldung bestätigt" message="Der Kalendereintrag ist unterwegs." onClose={() => setToast(false)} />
        </div>
      )}
    </main>
  );
}

Object.assign(window, { NetzwerkScreen });
