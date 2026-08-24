# Land des Vorsprungs

Unabhängige österreichische Medien- und Netzwerkplattform an der Schnittstelle von **Künstlicher Intelligenz** und **Digital Signage**.

*Das Medium & Netzwerk für die visuelle und digitale Zukunft der österreichischen Wirtschaft.*

## Schnellstart

```bash
npm install
npm run dev        # baut die Website und startet die Vorschau auf http://localhost:4873
```

## Redaktions-Verwaltung

```bash
npm run admin      # öffnet http://localhost:4874
```

Die Verwaltung ist das Steuerpult der Redaktion. Sie zeigt alle Entwürfe, die auf Freigabe warten, mit Marken-Prüfung, Vorschau im echten Layout und Bearbeitungsmöglichkeit (Titel, Standfirst, Autorenstimme, Text).

**Kein Beitrag geht ohne Ihre Freigabe online.** Der Ablauf:

1. **Entwurf entsteht** — täglich früh automatisch, oder manuell mit `npm run neu`
2. **Prüfen** — in der Verwaltung lesen, bei Bedarf redigieren, Vorschau ansehen
3. **Freigeben** — mit einem Klick; der Beitrag wird in die Website gebaut
4. **Übertragen** — „Jetzt auf die Website übertragen“ stellt die Freigaben online

Weitere Schaltflächen: **Neue Entwürfe holen** (holt die Entwürfe der Automation), **Verwerfen** (Entwurf aussortieren, Datei bleibt erhalten), **Zurückziehen** (veröffentlichten Beitrag von der Website nehmen).

## Redaktionstool (Kommandozeile)

Erzeugt Beitragsentwürfe über die Claude-API (Modell `claude-opus-4-8`) nach den verbindlichen Redaktionsregeln aus [design-system/readme.md](design-system/readme.md). Jeder erzeugte Beitrag trägt `status: entwurf` und erscheint erst nach Freigabe in der Verwaltung.

**API-Key einrichten** (einmalig): Datei `.env.beispiel` nach `.env` kopieren und den Key eintragen — die `.env` steht in der `.gitignore` und wird vom Tool automatisch geladen. Key erstellen: https://platform.claude.com → Settings → API Keys.

```bash
cp .env.beispiel .env        # dann ANTHROPIC_API_KEY=sk-ant-… in der .env eintragen

npm run neu -- --thema "Worauf es bei der ersten Signage-Ausschreibung ankommt" --ressort "Retail & Handel"
npm run auto                 # nimmt das oberste offene Thema aus dem Themenplan
npm run pruefen              # Marken-Linter über alle Beiträge
npm run liste                # Übersicht aller Beiträge mit Status
npm run build                # Website neu bauen (nur freigegebene Beiträge)
```

Leitplanken des Generators: keine erfundenen Firmen, Personen oder Zitate; Beispiele nur erkennbar hypothetisch; Zahlen als `[Platzhalterwert: …]` markiert.

## Ihre Kolumne

Einmal pro Woche erscheint der **Zwischenruf** — die Kolumne des Herausgebers. Sie ist das einzige Format, das ein Mensch schreibt, und hat eine eigene Form: rotes Reihen-Signet, kein Symbolbild, engerer Satzspiegel, größerer Anlaufabsatz, Signaturzeile mit Namen und am Ende die Einladung zur Gegenrede. Auf der Startseite bekommt sie ein eigenes Ink-Band.

```bash
npm run kolumne                                  # leere Vorlage zum Selberschreiben
npm run kolumne -- --stichpunkte "…"             # Rohentwurf aus Ihren Notizen
npm run kolumne -- --thema "…" --datum 2026-09-04
```

Die Variante mit `--stichpunkte` formuliert **nur aus, was in Ihren Notizen steht** — sie erfindet keine Meinungen, Erlebnisse oder Beispiele. Wo etwas fehlt, setzt sie `[Hier fehlt Ihr Beispiel]`. Der Text ist ein Rohentwurf, den Sie überarbeiten und verantworten.

**Haltung der Reihe** (in [content/redaktion.json](content/redaktion.json) hinterlegt, dort auch änderbar): kritisch, aber freundlich und offen — benennen, was schiefläuft, ohne jemanden vorzuführen; Fragen statt Urteile, wo die Sache offen ist; persönlich, aber nie privat.

Erscheinungstag und Reihenname stehen ebenfalls dort (`wochentag`, `kolumne`). Die Verwaltung erinnert Sie, solange die Kolumne der laufenden Woche fehlt.

## Redaktionsteam

Für das tägliche Magazin schreiben vier Autorenstimmen im Wechsel, jede mit eigenem Stilprofil ([content/redaktion.json](content/redaktion.json)): Vera Steinbach (Analyse & Strategie), Jakob Brandner (Reportage & Praxis), Milena Horvat (Kommentar & Debatte), Tobias Lengauer (Leitfäden & Service). Die Automation wählt die Stimme des Tages automatisch; manuell: `npm run neu -- --thema "…" --redakteur "Milena"`.

Die Kolumne ist davon ausgenommen — sie schreiben Sie selbst, und die Rotation überspringt Sie.

**Transparenz:** Die Beiträge selbst tragen keinen KI-Hinweis mehr — weil jeder Text vor der Veröffentlichung von der Redaktion geprüft und freigegeben wird und diese damit die redaktionelle Verantwortung trägt (so sieht es auch der EU AI Act, Art. 50, für redaktionell geprüfte Inhalte vor). Offengelegt wird das Verfahren gebündelt auf der [Über-Seite](https://werbung1-bot.github.io/landdesvorsprungs/ueber/#redaktion), auf die jeder Autorenkasten verlinkt.

## Bildwelt

Beiträge erhalten **Symbolbilder aus einem kuratierten Fotopool** ([site/fotos/](site/fotos/), Unsplash-Lizenz, Credit in der Bildunterschrift) — dokumentarische Motive, deterministisch je Ressort zugewiesen; per Frontmatter-Feld `bild: dateiname.jpg` lässt sich ein bestimmtes Poolbild setzen. Neue Fotos einfach in `site/fotos/` legen und in der `manifest.json` eintragen. Ressorts ohne Poolbild fallen auf die **generativen Signage-Raster** ([scripts/bilder.mjs](scripts/bilder.mjs)) zurück. Bewusst keine KI-generierten Fotos, die reale Orte vortäuschen — die Markenregel bleibt: kein Bildmaterial ist besser als das falsche.

## Design-System ansehen

- Klickbare Plattform-Vorlage: `design-system/ui_kits/plattform/index.html`
- Newsletter-Vorlage: `design-system/ui_kits/vorsprung-brief/index.html`
