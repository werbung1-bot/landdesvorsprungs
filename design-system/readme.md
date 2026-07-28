# Land des Vorsprungs — Design System

**Land des Vorsprungs** ist eine unabhängige österreichische Medien- und Netzwerkplattform an der
Schnittstelle von **Künstlicher Intelligenz** und **Digital Signage**. Sie zeigt, wie die Verschmelzung
von intelligenter Datenverarbeitung und dynamischen visuellen Touchpoints (Screens,
Screens-as-a-Service, interaktive Displays) den Wirtschaftsstandort Österreich verändert — von Handel
und Tourismus bis zu Industrie und Gastronomie.

**Claim:** *Das Medium & Netzwerk für die visuelle und digitale Zukunft der österreichischen Wirtschaft.*
**Name:** selbstbewusste Anlehnung an die Bundeshymne („Land der Berge…") — Tradition plus digitale
Zukunftsfähigkeit.

## Die drei Säulen (= die Produkte in diesem System)

| Säule | Was es ist | Oberfläche in diesem System |
| --- | --- | --- |
| **1. Das Magazin** | Digitales Fachmagazin: Case Studies, Marktanalysen, Interviews, Reports. Schwerpunkte Retail & Handel, Tourismus & Gastronomie, Smart City & Industrie | `ui_kits/plattform/` — Start, Magazin, Artikel |
| **2. Der Podcast** | *„Vorsprung im Gespräch"*, 20–30 Min. Interviews, daraus Video-Snacks für LinkedIn/Shorts/TikTok | `ui_kits/plattform/PodcastScreen.jsx` |
| **3. Das Netzwerk** | *„Der Vorsprung-Brief"* (Newsletter), LinkedIn-Community, Vorsprung-Roundtables (digital) und Vorsprung-Lunch/Abend-Events in Wien, Linz, Salzburg, Graz, Innsbruck | `ui_kits/plattform/NetzwerkScreen.jsx`, `ui_kits/vorsprung-brief/` |

**Zielgruppen:** Anwender (Handel, Tourismus, Industrie — suchen praxistaugliche Lösungen),
Lösungsanbieter (Tech & Agenturen — suchen qualifizierte B2B-Kontakte und Autorität),
Wirtschaftsöffentlichkeit & Politik (suchen datenbasierte Einblicke).
**USP:** Österreich-Fokus, konsequenter Blick auf das *Zusammenspiel* von Signage und KI, identitätsstarker Name.

## Quellenlage (wichtig)

Als Quelle lag **ausschließlich das Projektkonzept als Text** vor (Executive Summary, Säulen-Struktur,
Zielgruppen-Tabelle, USP — im Chat übergeben, kein Dateianhang).

**Nicht geliefert und daher nicht rekonstruiert:** Codebase, Figma-Datei oder -Link, Logo/Bildmarke,
Schriftlizenzen bzw. Font-Binaries, Foto- oder Illustrationsmaterial, bestehende Website, Slide-Template.
Alles Visuelle in diesem System ist daher ein **begründeter Erstentwurf**, nicht die Dokumentation einer
bestehenden Marke. Die drei Substitutionen sind unten unter *Caveats* aufgeführt.

---

# CONTENT FUNDAMENTALS

**Sprache:** Deutsch, österreichisches Wirtschaftsdeutsch. Anrede **„Sie"** (formell), aber ohne
Behördenton. Die Plattform spricht als Beobachter, nicht als Anbieter: „wir" nur dort, wo die Redaktion
selbst handelt („Wir versenden donnerstags."). Nie „Ich".

**Tonalität:** nüchtern, konkret, respektvoll neutral. Keine Superlative, keine Techno-Euphorie, kein
Vertriebsvokabular. Der Vorsprung wird belegt, nicht behauptet.

- ✅ „Zwölf Filialen nach vier Wochen Test. Was das Marketing dafür abgegeben hat."
- ✅ „Ein Briefing, sieben Minuten Lesezeit, jeden Donnerstag. Kostenlos, jederzeit kündbar."
- ❌ „Revolutionäre KI-Power für Ihr Business!"
- ❌ „Die Zukunft ist jetzt."

**Struktur von Headlines:** Aussage statt Etikett, 3–8 Wörter, gern mit konkretem Ort oder Zahl.
„Wenn der Screen den Preis kennt" · „Besucherlenkung im Zillertal" · „Linz testet Echtzeit-Bürgerinfo".
Kein Doppelpunkt-Muster („KI im Handel: Was Sie wissen müssen"), außer bei Formaten
(„Roundtable: KI im Tourismus").

**Standfirst/Lead:** ein Satz, der die Spannung benennt, nicht den Inhalt zusammenfasst.
„Wer entscheidet über den Inhalt, wenn niemand mehr Inhalte plant?"

**Casing:** Headlines und Fließtext in normaler deutscher Groß-/Kleinschreibung — **kein Title Case**.
Uppercase ausschließlich für Mono-Elemente: Kicker, Meta-Zeilen, Badges, Breadcrumb, Footer-Spaltentitel.
Wortmarke immer uppercase.

**Zahlen & Einheiten:** Dezimaltrennzeichen Komma, Tausenderpunkt („1.240"), Prozent mit
geschütztem Abstand („38 %"), Datum ausgeschrieben („18. Juli 2026"), Lesezeit „9 Min.".
**Jede Zahl braucht eine Quelle.** Unbelegte Werte werden sichtbar als *Platzhalterwert* markiert —
so wie in allen Kits dieses Systems.

**Gendern:** Doppelpunkt-Form, sparsam und nur wo es um Personengruppen geht
(„Entscheider:innen", „KI-Entwickler:innen"). Nie im Fließtext erzwingen.

**Anführungszeichen:** deutsche Form „…" (die Komponente `PullQuote` setzt sie automatisch).

**Emoji: nein.** Nirgends — nicht in UI, nicht im Newsletter, nicht in Social-Snippets.

**Vokabular der Marke:** Vorsprung, Touchpoint, Fläche (nicht „Werbefläche"), Screen, Signage,
Wirtschaftsstandort, Praxis, Case Study, Briefing, Roundtable, Lunch. Formate werden mit Namen
benannt: *Vorsprung im Gespräch*, *Der Vorsprung-Brief*, *Vorsprung-Roundtable*, *Vorsprung-Lunch*.

**CTA-Wortwahl:** Verb + Objekt, keine Ausrufezeichen. „Report laden", „Platz sichern",
„Alle Folgen", „Newsletter abonnieren", „Gast werden", „Anfrage senden".

---

# VISUAL FOUNDATIONS

**Grundhaltung:** österreichische Fachzeitschrift, die auf Screens gedacht ist. Gedruckt wirkende
Ruhe (warmes Papierweiß, feine Linien, enge Display-Headlines) trifft signage-typische Klarheit
(harte Kanten, hoher Kontrast, ein Signalrot). Alles, was nach Software-Dashboard oder Startup-Deck
aussieht, ist falsch: keine Verläufe als Flächen, keine Glow-Effekte, keine violett-blauen Gradients,
keine großen Rundungen, keine bunten Icon-Kacheln.

## Farbe

- **Rot-Weiß-Rot als Identitätsanker.** `--rot-500 #E4002B` (Signalrot) ist *Marke und Aktion*:
  Kicker, primäre Buttons, aktive Tab-Unterstriche, Zitat-Linien, Radio-Punkt. Nie als große Fläche
  hinter Text, außer im Thumbnail/Branding.
- **Ink** (`--ink-900 #0C1013` … `--ink-100`) sind kühl-alpine Neutraltöne: Text, Linien, dunkle Bänder.
  Ink-900 ist die zweite „Markenfläche" (Footer, Datenband, Podcast-Hero, Newsletter-Block).
- **Paper** (`--paper-050 #FBFAF8`, `--paper-100 #F4F1EC`) — warmes Weiß statt reinweiß; Karten sitzen
  in `#FFFFFF` auf `--paper-050`.
- **Datenblau** `--blau-500 #0B5FFF` markiert KI/Daten/Links; **Alpingrün** `--gruen-500` = positiv;
  **Bernstein** = Achtung. Maximal **zwei** Hintergrundfarben pro Seite (Paper + Ink).
- **Säulen-Akzente:** Magazin = rot, Podcast = ink, Netzwerk = blau (`--pillar-*`).

## Typografie

- **Archivo** (Display + UI): Headlines 700–800, `letter-spacing −0.02…−0.035em`, `line-height 1.02–1.14`.
  Große Headlines stehen eng und dicht — das ist das stärkste visuelle Merkmal.
- **Source Serif 4** (Long-form): Lead 21px, Body 18px, `line-height 1.62`, Satzbreite 720px.
  Serif signalisiert Redaktion, Sans signalisiert Interface — die Grenze wird nicht verwischt.
- **JetBrains Mono**: Kicker (12px, uppercase, `0.1em`), Meta-Zeilen, Daten, Badges, Breadcrumb.
  Mono ist die „Datenstimme" der Marke.
- Skala: 11 · 12 · 13 · 14 · 16 · 18 · 21 · 25 · 31 · 38 · 47 · 58 · 72 · 92.

## Raster, Abstände, Layout

4px-Basis (`--space-1…13`). Container 1240px, Artikel-Satzspiegel 720px, Seitenrand 32px.
Abschnittsabstand 96px, Blockabstand 32px, Kartenpolster 24px, Stapelabstand 16px.
Fixe Elemente: **Header sticky** (68px, `rgba(251,250,248,0.92)` + `backdrop-filter`),
**Podcast-Player sticky am unteren Rand**, Toast fixiert rechts unten. Sonst nichts.

## Linien, Kanten, Karten

- **Linien statt Boxen.** 2px Ink-Regel = neuer Abschnitt; 1px Hairline (`#E3E0D9`) = Listenzeile,
  Kartenrand, Trennung innerhalb eines Abschnitts. Episoden- und Artikellisten sind **nicht** eingerahmt.
- **Radien:** 0/2px Bilder, 3px Controls, 5px Karten, 8px nur Dialog, Pill nur für Chips/Badges.
- **Karten:** weiße Fläche, 1px Hairline, 5px Radius, **kein** Schatten im Ruhezustand,
  **nie** ein farbiger Left-Border (einzige Ausnahme: `Toast` mit 3px Tonleiste).

## Schatten & Transparenz

Schatten sind schwebenden Ebenen vorbehalten: `--shadow-2` Hover auf Event-Karten, `--shadow-3`
Dropdown/Hover-Lift, `--shadow-4` Dialog. Scrim `rgba(12,16,19,0.62)`.
Blur nur zweimal: Sticky-Header (`--blur-panel`) und Dialog-Scrim.
Für Text auf Bildern gilt **Protection-Gradient** (`--protect-bottom`), keine Kapseln.

## Bewegung

Kurz und ohne Bounce — wie ein Screen, der umschaltet: 80/140/220/360ms,
`--ease-standard cubic-bezier(0.2,0.6,0.2,1)`. Erlaubt sind Fade, kurzer Versatz (2px), Farbwechsel.
Verboten: Federn, Overshoot, parallaxe Scroll-Effekte, Zahlen-Count-ups.
`prefers-reduced-motion` schaltet alles ab (in `tokens/base.css`).

## Zustände

- **Hover:** Aktionen werden **dunkler** (rot-500 → rot-600), nie heller/transparenter.
  Sekundär-Button invertiert (Outline → volle Ink-Fläche). Artikel-Headline bekommt 2px Unterstreichung,
  das Bild skaliert 1,012. Karten heben sich −2px.
- **Press:** `scale(0.985)` plus eine weitere Stufe dunkler (rot-700).
- **Focus:** 2px `--focus-ring` Outline mit 2px Offset, bei Feldern zusätzlich `--shadow-focus`.
- **Disabled:** Opazität 0,42, `not-allowed`, keine Farbänderung.
- **Selected:** Ink-Fläche (Tag, Checkbox) — Rot bleibt der Aktion vorbehalten.

## Bildwelt

Es existiert **kein Bildmaterial**. Jede Bildfläche wird über `MediaFrame` als beschriftete
Platzhalterplatte gerendert (`--paper-100`, Hairline, Mono-Label). Wenn echtes Material entsteht,
gilt: dokumentarisch, kühl, natürliches Licht, echte österreichische Orte (Filiale, Talstation,
Werkshalle), Screens im Kontext statt Studio-Renderings, kein Grain, keine Duotone-Filter,
kein Stockfoto-Optimismus. Kein Bildmaterial ist besser als das falsche.

---

# ICONOGRAPHY

- **Set:** [Lucide](https://lucide.dev) 0.470.0 — **Substitution**, es wurde kein eigenes Set geliefert.
  Eingebunden per CDN (`https://unpkg.com/lucide@0.470.0/dist/umd/lucide.min.js`), keine lokalen Binaries.
- **Stil:** Outline, `stroke-width: 1.75` (passt zur Strichstärke von Archivo), 18px Standard,
  15px in kleinen Controls, 24px in Specimen/Hero-Kontexten. `currentColor`, nie zweifarbig.
- **Zugang:** immer über die Komponente `Icon` (`<Icon name="monitor-play" />`), nie handgezeichnete
  SVGs im Layout. Icon-only-Controls immer über `IconButton` mit `label` (a11y) und in der Regel
  mit `Tooltip`.
- **Kernvokabular:** `monitor-play` (Signage), `cpu` (KI), `mic` (Podcast), `newspaper` (Magazin),
  `users` (Netzwerk/Community), `calendar-days` (Events), `mail` (Newsletter), `trending-up` (Markt),
  `map-pin` (Standort), `bar-chart-3` (Report), `search`, `arrow-right`, `play`/`pause`, `download`,
  `bookmark`, `share-2`.
- **Keine Emoji, keine Icon-Fonts, keine Unicode-Piktogramme** als Icon-Ersatz. Zwei Unicode-Zeichen
  sind bewusst als *Typografie* im Einsatz: `▾` als Select-Caret und `✓` in der Checkbox — beide sind
  Schriftzeichen, keine Icons. Der Pfeil `→` darf in Linktexten stehen („Weiterlesen →").
- **Logo:** keines geliefert und keines erfunden. Wo eine Marke stünde, steht die Wortmarke in Archivo
  800 uppercase, optional mit einem 8–10px breiten rot-weiß-roten Vertikalbalken links
  (provisorisch, siehe `assets/README.md`).

---

# INDEX / MANIFEST

**Wurzel**

| Datei | Zweck |
| --- | --- |
| `styles.css` | einziger Einstiegspunkt für Konsumenten — nur `@import`-Zeilen |
| `readme.md` | dieses Dokument (Kontext, Content, Visual Foundations, Iconography, Index) |
| `SKILL.md` | Agent-Skill-Manifest für den Einsatz außerhalb dieses Projekts |
| `thumbnail.html` | Kachel des Design Systems |

**`tokens/`** — `fonts.css` (Google-Fonts-Substitution), `colors.css`, `typography.css`,
`spacing.css`, `radius.css`, `elevation.css`, `motion.css`, `base.css` (Element-Defaults + Utilities
`.lv-kicker`, `.lv-lead`, `.lv-prose`, `.lv-wordmark`, `.lv-rule`).

**`guidelines/`** — 18 Specimen-Karten für den Design-System-Tab: Farben (Signalrot, Ink, Paper,
Datenblau & Alpin, Status, Säulen-Akzente), Type (Display, Long-form, Mono, Gewichte),
Spacing (Skala, Rhythmus im Einsatz), Brand (Radien, Elevation, Motion, Wortmarke,
Linien & Kicker, Icons).

**`assets/`** — kein Logo, keine Bilder, keine Fonts (siehe `assets/README.md` — Begründung und Ersatzregeln).

**`components/` — 25 Komponenten**

- **core/** — `Button`, `IconButton`, `Icon`, `Badge`, `Tag`, `Card`
- **forms/** — `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`
- **navigation/** — `Tabs`, `Breadcrumb`
- **feedback/** — `Dialog`, `Toast`, `Tooltip`
- **editorial/** — `SectionHeading`, `MediaFrame`, `ArticleCard`, `EpisodeCard`, `EventCard`,
  `PullQuote`, `StatBlock`, `NewsletterSignup`

Jede Komponente: `Name.jsx` + `Name.d.ts` (Props-Vertrag) + `Name.prompt.md` (Wann/Wie + Beispiel).
Pro Ordner eine `*.card.html` mit den Zuständen und Varianten.

**Intentional additions** (weil keine Quelle eine Inventarliste vorgab — die Standard-Primitives sind
ergänzt um genau die Bausteine, die diese Plattform ausmachen):
`Icon` (Wrapper für den substituierten Glyph-Satz), `MediaFrame` (ehrlicher Bildplatzhalter, solange kein
Material existiert), `SectionHeading` (Abschnitts-Rhythmus aus 2px-Regel + Kicker), `ArticleCard`,
`EpisodeCard`, `EventCard`, `PullQuote`, `StatBlock`, `NewsletterSignup` (Magazin/Podcast/Netzwerk).
Nicht gebaut, weil kein Bedarf belegt ist: Avatar, Accordion, Table, Pagination, Datepicker.

**`ui_kits/`**

- `plattform/` — Website mit fünf Screens (Start, Magazin, Artikel, Podcast, Netzwerk), klickbar; siehe `ui_kits/plattform/README.md`
- `vorsprung-brief/` — Newsletter-Layout (640px); siehe `ui_kits/vorsprung-brief/README.md`

---

# CAVEATS / SUBSTITUTIONEN

1. **Fonts substituiert.** Keine Font-Binaries geliefert. Archivo / Source Serif 4 / JetBrains Mono
   werden per Google-Fonts-`@import` in `tokens/fonts.css` geladen — es gibt daher **keine lokalen
   `@font-face`-Regeln und keine Font-Dateien** im Projekt. Bei Lizenz-Fonts: Binaries in `assets/fonts/`
   ablegen, `tokens/fonts.css` durch echte `@font-face`-Regeln ersetzen, Familiennamen in
   `tokens/typography.css` anpassen.
2. **Icons substituiert.** Lucide via CDN statt eines Marken-Sets.
3. **Kein Logo.** Wortmarke typografisch, rot-weiß-roter Balken als Platzhalter-Signet.
4. **Kein Bildmaterial, keine echten Daten.** Alle Kennzahlen in Kits und Karten sind als
   *Platzhalterwert* ausgewiesen; alle Namen, Firmen und Zitate sind erfunden und müssen vor jeder
   externen Verwendung ersetzt werden.
5. **Kein Slide-Template**, da keines geliefert wurde — es wurden bewusst keine Beispiel-Slides erfunden.
