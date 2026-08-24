# Land des Vorsprungs

Unabhängige österreichische Medien- und Netzwerkplattform an der Schnittstelle von **Künstlicher Intelligenz** und **Digital Signage**.

*Das Medium & Netzwerk für die visuelle und digitale Zukunft der österreichischen Wirtschaft.*

## Schnellstart

```bash
npm install
npm run dev        # baut die Website und startet die Vorschau auf http://localhost:4873
```

## Redaktionstool

Erzeugt automatisiert Beitragsentwürfe über die Claude-API (Modell `claude-opus-4-8`) — nach den verbindlichen Redaktionsregeln aus [design-system/readme.md](design-system/readme.md). Jeder erzeugte Beitrag trägt `status: entwurf`, wird auf der Website sichtbar als **KI-Entwurf** gekennzeichnet und durchläuft sofort die Marken-Prüfung.

**API-Key einrichten** (einmalig): Datei `.env.beispiel` nach `.env` kopieren und den Key eintragen — die `.env` steht in der `.gitignore` und wird vom Tool automatisch geladen. Key erstellen: https://platform.claude.com → Settings → API Keys.

```bash
cp .env.beispiel .env        # dann ANTHROPIC_API_KEY=sk-ant-… in der .env eintragen

npm run neu -- --thema "Worauf es bei der ersten Signage-Ausschreibung ankommt" --ressort "Retail & Handel"
npm run pruefen              # Marken-Linter über alle Beiträge (Emoji, Du-Anrede, Floskeln, Zahlen ohne Quelle …)
npm run liste                # Übersicht aller Beiträge mit Status
npm run build                # Website neu bauen
```

Leitplanken des Generators: keine erfundenen Firmen, Personen oder Zitate; Beispiele nur erkennbar hypothetisch; Zahlen als `[Platzhalterwert: …]` markiert. Veröffentlicht wird ein Entwurf erst, wenn die Redaktion geprüft und `status: veröffentlicht` gesetzt hat.

## Inhalt dieses Ordners

| Pfad | Inhalt |
| --- | --- |
| [content/artikel/](content/artikel/) | Redaktionelle Beiträge (Markdown mit Frontmatter) |
| [content/themenplan.md](content/themenplan.md) | Themen-Backlog für die Redaktions-Automation (montags nimmt sie das oberste offene Thema) |
| [tool/redaktion.mjs](tool/redaktion.mjs) | Redaktionstool: Entwürfe generieren, prüfen, auflisten |
| [scripts/](scripts/build.mjs) | Statischer Site-Generator, Vorschau-Server, Markdown-Parser |
| [site/site.css](site/site.css) | Website-Komponenten auf Basis der Design-System-Tokens |
| [design-system/](design-system/readme.md) | Design-System: Tokens, 25 Komponenten, Guidelines, UI-Kits — **Markenregeln verbindlich** |
| [content/redaktion.json](content/redaktion.json) | Das Redaktionsteam: vier KI-Autor:innen mit Stilprofilen, täglicher Wechsel |
| [site/fotos/](site/fotos/) | Kuratierter Fotopool mit Manifest (Symbolbilder, Unsplash-Lizenz) |
| [.github/workflows/](.github/workflows/) | Automatisierung: Deploy bei Push, täglicher Redaktionslauf |
| `dist/` | Generierte Website (nicht eingecheckt; `npm run build`) |
| `KONZEPT.md`, `exposee.html` | Interne Unterlagen — nur lokal, bewusst nicht im Repository |

## Beitragsformat

```markdown
---
titel: Aussage-Headline, 3 bis 8 Wörter
standfirst: Ein Satz, der die Spannung benennt.
ressort: Retail & Handel
format: Analyse
autor: Redaktion
datum: 2026-07-25
status: entwurf | veröffentlicht
tags: Schlagwort, Schlagwort
---
Beitragstext in Markdown (##-Zwischenüberschriften, Listen, > Zitate).
```

## Redaktionsteam

Vier klar gekennzeichnete **KI-Autor:innen** schreiben im täglichen Wechsel, jede Stimme mit eigenem Stilprofil ([content/redaktion.json](content/redaktion.json)): Vera Steinbach (Analyse & Strategie), Jakob Brandner (Reportage & Praxis), Milena Horvat (Kommentar & Debatte), Tobias Lengauer (Leitfäden & Service). Die Automation wählt die Stimme des Tages automatisch; manuell: `npm run neu -- --thema "…" --redakteur "Milena"`. Jeder Artikel trägt einen Autorenkasten mit KI-Transparenzhinweis.

## Bildwelt

Beiträge erhalten **Symbolbilder aus einem kuratierten Fotopool** ([site/fotos/](site/fotos/), Unsplash-Lizenz, Credit in der Bildunterschrift) — dokumentarische Motive, deterministisch je Ressort zugewiesen; per Frontmatter-Feld `bild: dateiname.jpg` lässt sich ein bestimmtes Poolbild setzen. Neue Fotos einfach in `site/fotos/` legen und in der `manifest.json` eintragen. Ressorts ohne Poolbild fallen auf die **generativen Signage-Raster** ([scripts/bilder.mjs](scripts/bilder.mjs)) zurück. Bewusst keine KI-generierten Fotos, die reale Orte vortäuschen — die Markenregel bleibt: kein Bildmaterial ist besser als das falsche.

## Design-System ansehen

- Klickbare Plattform-Vorlage: `design-system/ui_kits/plattform/index.html`
- Newsletter-Vorlage: `design-system/ui_kits/vorsprung-brief/index.html`
