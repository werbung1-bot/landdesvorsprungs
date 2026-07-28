# assets/

**Kein Logo, keine Bildmarke und keine Fotostrecke wurden mit dem Briefing geliefert.**
Dieser Ordner enthält daher bewusst keine nachgebaute Wortmarke als Datei.

- **Wortmarke:** überall, wo ein Logo stehen würde, wird der Name typografisch gesetzt:
  Archivo 800, uppercase, `letter-spacing: -0.035em`, zweizeilig „LAND DES / VORSPRUNGS".
  Optional links davor ein 10px breiter rot-weiß-roter Vertikalbalken (`--rot-500` / `#fff` / `--rot-500`)
  als provisorisches Erkennungszeichen — siehe `guidelines/brand-wordmark.card.html`.
  Das ist ein **Platzhalter**, keine finale Marke.
- **Icons:** kein eigenes Set geliefert. Substitution: [Lucide](https://lucide.dev) 0.470.0 via CDN
  (`https://unpkg.com/lucide@0.470.0/dist/umd/lucide.min.js`), Outline, `stroke-width: 1.75`.
- **Bilder:** keine. Alle Bildflächen werden über `MediaFrame` als beschriftete Platzhalterplatte
  gerendert. Kein Stock-Material einsetzen, bis echte Assets vorliegen.
- **Fonts:** keine Binaries geliefert. Google Fonts als Substitution (siehe `tokens/fonts.css`).
