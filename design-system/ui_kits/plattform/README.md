# UI Kit — Plattform (Website)

Klickbare Rekonstruktion der Web-Plattform *Land des Vorsprungs* mit allen drei Säulen in einer Navigation.

**Einstieg:** `index.html` (1280px Design-Breite). Der Router liegt im index-Script, Screens sind eigenständige JSX-Dateien.

| Datei | Screen | Inhalt |
| --- | --- | --- |
| `Chrome.jsx` | Header/Footer + Daten | Wortmarke, Sticky-Header mit Blur, dunkler Footer, gemeinsame Demo-Daten (`ARTICLES`, `EPISODES`, `EVENTS`, `TOPICS`) |
| `HomeScreen.jsx` | Start | Aufmacher (Feature + Aktuell-Spalte), Schwerpunkte mit Tag-Filter, dunkles Datenband, Podcast-Teaser, Newsletter |
| `ThemenScreen.jsx` | Magazin | Tabs, Themen-Filter, Sortierung, 3-spaltiges Artikelraster |
| `ArticleScreen.jsx` | Artikel | Breadcrumb, 720px Satzspiegel, Bildfläche, Pull-Quote, Kennzahlen, Weiterlesen-Spalte |
| `PodcastScreen.jsx` | Podcast | Dunkler Hero, Episodenliste, Video-Snack, Sticky-Player |
| `NetzwerkScreen.jsx` | Netzwerk | Kennzahlen, Event-Liste mit Digital/Vor-Ort-Filter, Partner-Formular, Dialog + Toast |

**Interaktionen:** Navigation im Header, Artikel öffnen (Karte anklicken), Themen filtern (Tags wirken über Start und Magazin hinweg), Episode abspielen (Player erscheint unten), Event-Anmeldung (Dialog → Toast).

**Bewusst leer:** Bildflächen (kein Bildmaterial geliefert), Tab "Reports & Whitepaper" (im Briefing genannt, nicht ausgearbeitet), alle Kennzahlen sind als *Platzhalterwert* gekennzeichnet.
