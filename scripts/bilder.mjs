// Generative Bildwelt: abstrakte Signage-Raster aus dem Token-Farbraum.
// Deterministisch pro Beitrag (Seed = Slug) — klar als Illustration erkennbar,
// kein vorgetäuschtes Fotomaterial (siehe design-system/readme.md, Bildwelt).

const FARBEN = {
  ink900: "#0c1013",
  ink800: "#171c21",
  ink700: "#2a3239",
  paper: "#fbfaf8",
  rot: "#e4002b",
  blau: "#0b5fff",
  gruen: "#1f8a63",
  bernstein: "#e39a0c",
};

// Akzent je Ressort — nur Farben aus dem Design-System.
// Datenblau steht laut Markenregeln für KI/Daten, Alpingrün für Tourismus.
const RESSORT_AKZENT = {
  "Retail & Handel": FARBEN.rot,
  "Tourismus & Gastronomie": FARBEN.gruen,
  "Smart City & Industrie": FARBEN.bernstein,
  "KI-Strategie": FARBEN.blau,
  "Digital Signage": FARBEN.rot,
  "In eigener Sache": FARBEN.rot,
};

function seedAusText(text) {
  let h = 2166136261;
  for (const zeichen of text) {
    h ^= zeichen.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function prng(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function raster({ seed, akzent, breite, hoehe, spalten, zeilen }) {
  const zufall = prng(seed);
  const abstand = 8;
  const zelleB = (breite - abstand * (spalten + 1)) / spalten;
  const zelleH = (hoehe - abstand * (zeilen + 1)) / zeilen;

  // Akzent-Cluster als Random Walk, startet im mittleren Drittel,
  // damit das Motiv jeden object-fit-Zuschnitt übersteht.
  const cluster = new Set();
  let cx = Math.floor(spalten / 3 + zufall() * (spalten / 3));
  let cy = Math.floor(zeilen / 3 + zufall() * (zeilen / 3));
  const schritte = 9 + Math.floor(zufall() * 7);
  for (let i = 0; i < schritte; i++) {
    cluster.add(`${cx},${cy}`);
    const richtung = zufall();
    if (richtung < 0.3) cx = Math.min(spalten - 2, cx + 1);
    else if (richtung < 0.5) cx = Math.max(1, cx - 1);
    else if (richtung < 0.78) cy = Math.min(zeilen - 2, cy + 1);
    else cy = Math.max(1, cy - 1);
  }

  const rechtecke = [];
  for (let y = 0; y < zeilen; y++) {
    for (let x = 0; x < spalten; x++) {
      const px = (abstand + (zelleB + abstand) * x).toFixed(1);
      const py = (abstand + (zelleH + abstand) * y).toFixed(1);
      const w = zufall();
      let fuellung = FARBEN.ink800;
      let deckkraft = "";
      if (cluster.has(`${x},${y}`)) {
        fuellung = akzent;
      } else if (
        cluster.has(`${x + 1},${y}`) || cluster.has(`${x - 1},${y}`) ||
        cluster.has(`${x},${y + 1}`) || cluster.has(`${x},${y - 1}`)
      ) {
        if (w < 0.4) { fuellung = akzent; deckkraft = ' opacity="0.38"'; }
        else if (w < 0.55) fuellung = FARBEN.ink700;
      } else if (w < 0.05) {
        fuellung = FARBEN.paper; deckkraft = ' opacity="0.85"';
      } else if (w < 0.24) {
        fuellung = FARBEN.ink700;
      } else if (w < 0.36) {
        fuellung = FARBEN.ink900;
      }
      rechtecke.push(`<rect x="${px}" y="${py}" width="${zelleB.toFixed(1)}" height="${zelleH.toFixed(1)}" rx="2" fill="${fuellung}"${deckkraft}/>`);
    }
  }

  // Eine feine Akzentlinie über die volle Breite — das Linien-Motiv der Marke.
  const linieY = (abstand + (zelleH + abstand) * (1 + Math.floor(zufall() * (zeilen - 2))) - abstand / 2 - 2).toFixed(1);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${breite} ${hoehe}" role="img" aria-label="">
<rect width="${breite}" height="${hoehe}" fill="${FARBEN.ink900}"/>
${rechtecke.join("\n")}
<rect x="0" y="${linieY}" width="${breite}" height="4" fill="${akzent}"/>
</svg>
`;
}

export function artikelBild(slug, ressort) {
  return raster({
    seed: seedAusText(slug),
    akzent: RESSORT_AKZENT[ressort] ?? FARBEN.rot,
    breite: 1600,
    hoehe: 900,
    spalten: 16,
    zeilen: 9,
  });
}

export function podcastArtwork() {
  return raster({
    seed: seedAusText("vorsprung-im-gespraech"),
    akzent: FARBEN.rot,
    breite: 1200,
    hoehe: 1200,
    spalten: 12,
    zeilen: 12,
  });
}
