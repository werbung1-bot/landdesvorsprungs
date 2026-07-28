#!/usr/bin/env node
// Redaktionstool für Land des Vorsprungs.
//
//   node tool/redaktion.mjs neu --thema "…" [--ressort "…"] [--format "…"] [--notizen "…"] [--modell claude-opus-4-8]
//   node tool/redaktion.mjs pruefen [datei.md]     (ohne Datei: alle Beiträge)
//   node tool/redaktion.mjs liste
//
// „neu" erzeugt per Claude-API einen Beitragsentwurf (status: entwurf) nach den
// Redaktionsregeln des Design-Systems und prüft ihn sofort mit dem Marken-Linter.

import Anthropic from "@anthropic-ai/sdk";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArticleFile } from "../scripts/markdown.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARTIKEL_DIR = path.join(ROOT, "content", "artikel");

// API-Key aus der .env im Projektordner laden (falls vorhanden).
// Bereits gesetzte Umgebungsvariablen haben Vorrang; die .env steht in der .gitignore.
try {
  process.loadEnvFile(path.join(ROOT, ".env"));
} catch {
  // keine .env vorhanden — Umgebung wird unverändert genutzt
}
const STANDARD_MODELL = "claude-opus-4-8";

const RESSORTS = ["Retail & Handel", "Tourismus & Gastronomie", "Smart City & Industrie", "KI-Strategie", "Digital Signage"];
const FORMATE = ["Analyse", "Leitfaden", "Hintergrund", "Kommentar"];

/* ── Argumente ── */
function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--")) {
      args[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
    } else {
      args._.push(argv[i]);
    }
  }
  return args;
}

const slugify = (s) =>
  s
    .toLowerCase()
    .replaceAll("ä", "ae").replaceAll("ö", "oe").replaceAll("ü", "ue").replaceAll("ß", "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

/* ── Redaktionsregeln aus dem Design-System ── */
async function contentFundamentals() {
  const readme = await readFile(path.join(ROOT, "design-system", "readme.md"), "utf8");
  const m = readme.match(/# CONTENT FUNDAMENTALS\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error("CONTENT FUNDAMENTALS in design-system/readme.md nicht gefunden");
  return m[1].trim();
}

/* ── Marken-Linter ── */
const FLOSKELN = [
  "revolutionär", "disruptiv", "bahnbrechend", "game-changer", "gamechanger",
  "die zukunft ist jetzt", "ki-power", "supercharge", "next level", "einzigartig", "unschlagbar",
];

export function pruefeBeitrag({ meta, body }) {
  const fehler = [];
  const warnungen = [];
  const alles = [meta.titel ?? "", meta.standfirst ?? "", body].join("\n");

  // Emoji sind markenweit ausgeschlossen
  const emoji = alles.match(/\p{Extended_Pictographic}/gu);
  if (emoji) fehler.push(`Emoji gefunden (${[...new Set(emoji)].join(" ")}) — die Marke verwendet keine Emoji`);

  // Sie-Form
  const du = alles.match(/\b(du|dich|dir|dein|deine|deinem|deinen|deiner|deines)\b/gi);
  if (du) fehler.push(`Du-Anrede gefunden (${[...new Set(du.map((d) => d.toLowerCase()))].join(", ")}) — die Marke spricht Leser:innen mit „Sie" an`);

  // Vertriebsvokabular / Superlative
  for (const floskel of FLOSKELN) {
    if (alles.toLowerCase().includes(floskel)) fehler.push(`Floskel „${floskel}" — Tonalität: nüchtern, konkret, keine Techno-Euphorie`);
  }

  // Ausrufezeichen
  const rufe = (alles.match(/!/g) ?? []).length;
  if (rufe) warnungen.push(`${rufe}× Ausrufezeichen — die Marke behauptet nicht, sie belegt`);

  // Headline: Aussage, 3–8 Wörter, kein Doppelpunkt-Muster
  const titelWorte = (meta.titel ?? "").split(/\s+/).filter(Boolean).length;
  if (titelWorte && (titelWorte < 3 || titelWorte > 8)) warnungen.push(`Titel hat ${titelWorte} Wörter — Vorgabe: 3 bis 8`);
  if ((meta.titel ?? "").includes(":") && !/^(Roundtable|Interview|Report):/.test(meta.titel)) {
    warnungen.push("Titel mit Doppelpunkt-Muster — Vorgabe: Aussage statt Etikett");
  }

  // Standfirst: genau ein Satz
  const saetze = ((meta.standfirst ?? "").match(/[.!?](\s|$)/g) ?? []).length;
  if (saetze > 1) warnungen.push(`Standfirst hat ${saetze} Sätze — Vorgabe: ein Satz, der die Spannung benennt`);

  // Zahlen brauchen eine Quelle oder eine Platzhalter-Markierung
  const zahlen = [];
  for (const m of body.matchAll(/\d[\d.,]*\s*(?:%|Prozent|Euro|€)?/g)) {
    const zahl = m[0].trim();
    if (/^(19|20)\d{2}\.?$/.test(zahl.replace(/[.,]$/, ""))) continue; // Jahreszahlen
    const umfeld = body.slice(Math.max(0, m.index - 120), m.index + 120);
    if (/Platzhalterwert|Quelle:/i.test(umfeld)) continue;
    zahlen.push(zahl.replace(/[.,]$/, ""));
  }
  if (zahlen.length) {
    warnungen.push(`Zahlen ohne Quellen- oder Platzhalter-Markierung: ${[...new Set(zahlen)].slice(0, 8).join(", ")} — jede Zahl braucht eine Quelle`);
  }

  // Länge
  const worte = body.split(/\s+/).filter(Boolean).length;
  if (worte < 350) warnungen.push(`Nur ${worte} Wörter — für einen Magazin-Beitrag knapp`);
  if (worte > 1300) warnungen.push(`${worte} Wörter — für das Format sehr lang`);

  return { fehler, warnungen };
}

async function befehlPruefen(dateien) {
  const ziele = dateien.length
    ? dateien.map((d) => path.resolve(d))
    : (await readdir(ARTIKEL_DIR)).filter((f) => f.endsWith(".md")).map((f) => path.join(ARTIKEL_DIR, f));

  let fehlerGesamt = 0;
  for (const datei of ziele) {
    const geparst = parseArticleFile(await readFile(datei, "utf8"));
    const { fehler, warnungen } = pruefeBeitrag(geparst);
    fehlerGesamt += fehler.length;
    const status = fehler.length ? "FEHLER" : warnungen.length ? "WARNUNG" : "OK";
    console.log(`\n${status.padEnd(7)} ${path.basename(datei)}`);
    for (const f of fehler) console.log(`  ✗ ${f}`);
    for (const w of warnungen) console.log(`  △ ${w}`);
  }
  console.log("");
  if (fehlerGesamt) process.exit(1);
}

/* ── Beitrag generieren ── */
const ARTIKEL_SCHEMA = {
  type: "object",
  properties: {
    titel: { type: "string", description: "Headline als Aussage, 3 bis 8 Wörter, normale deutsche Groß-/Kleinschreibung, kein Doppelpunkt-Muster" },
    standfirst: { type: "string", description: "Genau ein Satz, der die Spannung des Themas benennt — keine Inhaltszusammenfassung" },
    ressort: { type: "string", enum: RESSORTS },
    format: { type: "string", enum: FORMATE },
    tags: { type: "array", items: { type: "string" }, description: "2 bis 4 kurze Schlagworte" },
    body_markdown: {
      type: "string",
      description: "Beitragstext in Markdown: Absätze durch Leerzeilen, 2 bis 4 Zwischenüberschriften mit ##, optional Listen mit '- '. Keine H1, keine Links, keine Zitate.",
    },
  },
  required: ["titel", "standfirst", "ressort", "format", "tags", "body_markdown"],
  additionalProperties: false,
};

async function befehlNeu(args) {
  const thema = typeof args.thema === "string" ? args.thema.trim() : "";
  if (!thema) {
    console.error('Fehlt: --thema "…"\nBeispiel: npm run neu -- --thema "Worauf es bei der ersten Signage-Ausschreibung ankommt" --ressort "Retail & Handel"');
    process.exit(1);
  }
  await erzeugeEntwurf({
    thema,
    ressort: typeof args.ressort === "string" ? args.ressort : "",
    format: typeof args.format === "string" ? args.format : "",
    notizen: typeof args.notizen === "string" ? args.notizen : "",
    modell: typeof args.modell === "string" ? args.modell : STANDARD_MODELL,
  });
}

async function erzeugeEntwurf({ thema, ressort = "", format = "", notizen = "", modell = STANDARD_MODELL }) {
  const regeln = await contentFundamentals();
  const system = `Du schreibst redaktionelle Beiträge für „Land des Vorsprungs", die unabhängige österreichische Medien- und Netzwerkplattform an der Schnittstelle von Künstlicher Intelligenz und Digital Signage. Zielpublikum: Entscheider:innen in Handel, Tourismus, Industrie und Verwaltung sowie Lösungsanbieter.

REDAKTIONSREGELN (verbindlich, aus dem Design-System der Marke):

${regeln}

WAHRHAFTIGKEIT (verbindlich — der Beitrag erscheint zunächst als gekennzeichneter KI-Entwurf, die Redaktion prüft vor Veröffentlichung):
- Erfinde keine realen Firmen, Personen, Produkte, Studien oder Ereignisse und keine wörtlichen Zitate.
- Beispiele nur anonymisiert und erkennbar hypothetisch („ein steirischer Möbelhändler", „angenommen, eine Talstation…").
- Konkrete Zahlen möglichst vermeiden. Wo eine Zahl den Punkt trägt, markiere sie als [Platzhalterwert: was die Redaktion recherchieren muss].
- Schreibe aus fachlicher Kenntnis der Domäne (Digital Signage, KI am POS, Besucherlenkung, Content-Automatisierung), nicht aus behaupteter Aktualität: keine „jüngsten Studien", keine „letzte Woche"-Bezüge.

LÄNGE UND FORM: 500 bis 900 Wörter. Einstieg ohne Vorrede — der erste Absatz steht mitten im Thema. Der Schluss ist ein Gedanke, kein Fazit-Etikett.`;

  const nutzer = [
    `Thema des Beitrags: ${thema}`,
    ressort ? `Gewünschtes Ressort: ${ressort}` : "",
    format ? `Gewünschtes Format: ${format}` : "",
    notizen ? `Notizen der Redaktion: ${notizen}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const client = new Anthropic();
  process.stderr.write(`Erzeuge Entwurf (${modell}) `);
  const tick = setInterval(() => process.stderr.write("·"), 1500);

  let nachricht;
  try {
    const stream = client.messages.stream({
      model: modell,
      max_tokens: 32000,
      thinking: { type: "adaptive" },
      system,
      messages: [{ role: "user", content: nutzer }],
      output_config: { format: { type: "json_schema", schema: ARTIKEL_SCHEMA } },
    });
    nachricht = await stream.finalMessage();
  } catch (err) {
    clearInterval(tick);
    process.stderr.write("\n");
    if (err instanceof Anthropic.AuthenticationError) {
      console.error("Kein API-Zugang: ANTHROPIC_API_KEY setzen (https://platform.claude.com) oder mit `ant auth login` anmelden.");
    } else if (err instanceof Anthropic.RateLimitError) {
      console.error("Rate-Limit erreicht — bitte kurz warten und erneut versuchen.");
    } else if (err instanceof Anthropic.APIError) {
      console.error(`API-Fehler (${err.status}): ${err.message}`);
    } else {
      console.error(err);
    }
    process.exit(1);
  }
  clearInterval(tick);
  process.stderr.write("\n");

  if (nachricht.stop_reason === "refusal") {
    console.error("Die Anfrage wurde vom Modell abgelehnt (stop_reason: refusal). Thema anders formulieren.");
    process.exit(1);
  }
  if (nachricht.stop_reason === "max_tokens") {
    console.error("Abbruch: Token-Limit erreicht — Thema enger fassen oder erneut versuchen.");
    process.exit(1);
  }

  const text = nachricht.content.find((b) => b.type === "text")?.text ?? "";
  const artikel = JSON.parse(text);

  const heute = new Date().toISOString().slice(0, 10);
  const slug = `${heute}-${slugify(artikel.titel)}`;
  const datei = path.join(ARTIKEL_DIR, `${slug}.md`);

  const frontmatter = [
    "---",
    `titel: ${artikel.titel}`,
    `standfirst: ${artikel.standfirst}`,
    `ressort: ${artikel.ressort}`,
    `format: ${artikel.format}`,
    "autor: Redaktion (KI-Entwurf)",
    `datum: ${heute}`,
    "status: entwurf",
    `tags: ${artikel.tags.join(", ")}`,
    `generator: ${modell}`,
    "---",
    "",
  ].join("\n");

  await writeFile(datei, frontmatter + artikel.body_markdown.trim() + "\n");

  const usage = nachricht.usage;
  console.log(`\n✓ Entwurf gespeichert: content/artikel/${slug}.md`);
  console.log(`  Titel:      ${artikel.titel}`);
  console.log(`  Standfirst: ${artikel.standfirst}`);
  console.log(`  Ressort:    ${artikel.ressort} · ${artikel.format}`);
  console.log(`  Tokens:     ${usage.input_tokens} rein / ${usage.output_tokens} raus`);

  const { fehler, warnungen } = pruefeBeitrag({ meta: artikel.titel ? { titel: artikel.titel, standfirst: artikel.standfirst } : {}, body: artikel.body_markdown });
  if (fehler.length || warnungen.length) {
    console.log("\nMarken-Prüfung:");
    for (const f of fehler) console.log(`  ✗ ${f}`);
    for (const w of warnungen) console.log(`  △ ${w}`);
  } else {
    console.log("  Marken-Prüfung: OK");
  }
  console.log("\nNächste Schritte: Entwurf redigieren, dann `npm run build`.");
  return slug;
}

/* ── Automatischer Lauf aus dem Themenplan ── */
const THEMENPLAN = path.join(ROOT, "content", "themenplan.md");

async function befehlAuto(args) {
  const plan = await readFile(THEMENPLAN, "utf8");
  const zeilen = plan.split("\n");
  const index = zeilen.findIndex((z) => /^- \[ \] .+/.test(z));

  if (index === -1) {
    console.log("Themenplan: keine offenen Themen — nichts zu tun. (content/themenplan.md ergänzen)");
    return;
  }

  const [thema, ressort, format] = zeilen[index]
    .replace(/^- \[ \] /, "")
    .split("|")
    .map((t) => t.trim());

  if (args.dry) {
    console.log(`Nächstes Thema: ${thema}${ressort ? ` | ${ressort}` : ""}${format ? ` | ${format}` : ""}`);
    return;
  }

  const slug = await erzeugeEntwurf({ thema, ressort: ressort ?? "", format: format ?? "" });
  zeilen[index] = `- [x] ${thema}${ressort ? ` | ${ressort}` : ""}${format ? ` | ${format}` : ""} → ${slug}`;
  await writeFile(THEMENPLAN, zeilen.join("\n"));
  console.log("Themenplan aktualisiert.");
}

async function befehlListe() {
  const files = (await readdir(ARTIKEL_DIR)).filter((f) => f.endsWith(".md")).sort().reverse();
  console.log("");
  for (const file of files) {
    const { meta } = parseArticleFile(await readFile(path.join(ARTIKEL_DIR, file), "utf8"));
    const status = (meta.status ?? "?").toUpperCase().padEnd(14);
    console.log(`${status} ${meta.datum ?? "????-??-??"}  ${meta.titel ?? file}`);
  }
  console.log("");
}

/* ── Einstieg ── */
const args = parseArgs(process.argv.slice(3));
const befehl = process.argv[2];

switch (befehl) {
  case "neu":
    await befehlNeu(args);
    break;
  case "auto":
    await befehlAuto(args);
    break;
  case "pruefen":
    await befehlPruefen(args._);
    break;
  case "liste":
    await befehlListe();
    break;
  default:
    console.log(`Redaktionstool — Land des Vorsprungs

  npm run neu -- --thema "…" [--ressort "…"] [--format "…"] [--notizen "…"]
  node tool/redaktion.mjs auto [--dry]   (nimmt das oberste offene Thema aus content/themenplan.md)
  npm run pruefen [-- datei.md]
  npm run liste

Ressorts: ${RESSORTS.join(" · ")}
Formate:  ${FORMATE.join(" · ")}`);
}
