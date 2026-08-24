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
const KOLUMNE_RESSORT = "Kolumne";

/* ── Redaktionsteam (KI-Autor:innen mit eigenen Stilprofilen) ── */
async function ladeRedaktion() {
  return JSON.parse(await readFile(path.join(ROOT, "content", "redaktion.json"), "utf8"));
}

// Täglicher Wechsel unter den KI-Stimmen. Menschliche Autor:innen (Kolumne)
// werden von der Automation nie ausgewählt — sie schreiben selbst.
function redakteurDesTages(team) {
  const stimmen = team.filter((p) => !p.mensch);
  return stimmen[Math.floor(Date.now() / 86_400_000) % stimmen.length];
}

export function kolumnistFinden(team) {
  return team.find((p) => p.mensch) ?? null;
}

async function waehleRedakteur(name) {
  const team = await ladeRedaktion();
  if (name) {
    const treffer = team.find((p) => p.name.toLowerCase().includes(String(name).toLowerCase()));
    if (!treffer) {
      console.error(`Unbekannte:r Redakteur:in „${name}". Im Team: ${team.map((p) => p.name).join(", ")}`);
      process.exit(1);
    }
    return treffer;
  }
  return redakteurDesTages(team);
}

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

  // Länge — Kolumnen sind bewusst kürzer als Magazinbeiträge
  const istKolumne = (meta.ressort ?? "") === "Kolumne";
  const worte = body.split(/\s+/).filter(Boolean).length;
  const untergrenze = istKolumne ? 250 : 350;
  const obergrenze = istKolumne ? 900 : 1300;
  if (worte < untergrenze) warnungen.push(`Nur ${worte} Wörter — für ${istKolumne ? "eine Kolumne" : "einen Magazin-Beitrag"} knapp`);
  if (worte > obergrenze) warnungen.push(`${worte} Wörter — für das Format sehr lang`);

  return { fehler, warnungen };
}

async function befehlPruefen(dateien, nurFreigegebene = false) {
  const ziele = dateien.length
    ? dateien.map((d) => path.resolve(d))
    : (await readdir(ARTIKEL_DIR)).filter((f) => f.endsWith(".md")).map((f) => path.join(ARTIKEL_DIR, f));

  let fehlerGesamt = 0;
  let uebersprungen = 0;
  for (const datei of ziele) {
    const geparst = parseArticleFile(await readFile(datei, "utf8"));
    // Auf der Website landen nur freigegebene Beiträge — der Deploy prüft daher nur diese.
    if (nurFreigegebene && (geparst.meta.status ?? "entwurf").toLowerCase() !== "veröffentlicht") {
      uebersprungen++;
      continue;
    }
    const { fehler, warnungen } = pruefeBeitrag(geparst);
    fehlerGesamt += fehler.length;
    const status = fehler.length ? "FEHLER" : warnungen.length ? "WARNUNG" : "OK";
    console.log(`\n${status.padEnd(7)} ${path.basename(datei)}`);
    for (const f of fehler) console.log(`  ✗ ${f}`);
    for (const w of warnungen) console.log(`  △ ${w}`);
  }
  if (uebersprungen) console.log(`\n(${uebersprungen} unveröffentlichte Beiträge übersprungen)`);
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
    redakteur: await waehleRedakteur(typeof args.redakteur === "string" ? args.redakteur : ""),
  });
}

async function erzeugeEntwurf({ thema, ressort = "", format = "", notizen = "", modell = STANDARD_MODELL, redakteur = null }) {
  const regeln = await contentFundamentals();
  const system = `Du schreibst redaktionelle Beiträge für „Land des Vorsprungs", die unabhängige österreichische Medien- und Netzwerkplattform an der Schnittstelle von Künstlicher Intelligenz und Digital Signage. Zielpublikum: Entscheider:innen in Handel, Tourismus, Industrie und Verwaltung sowie Lösungsanbieter.

REDAKTIONSREGELN (verbindlich, aus dem Design-System der Marke):

${regeln}

WAHRHAFTIGKEIT (verbindlich — der Beitrag erscheint zunächst als gekennzeichneter KI-Entwurf, die Redaktion prüft vor Veröffentlichung):
- Erfinde keine realen Firmen, Personen, Produkte, Studien oder Ereignisse und keine wörtlichen Zitate.
- Beispiele nur anonymisiert und erkennbar hypothetisch („ein steirischer Möbelhändler", „angenommen, eine Talstation…").
- Konkrete Zahlen möglichst vermeiden. Wo eine Zahl den Punkt trägt, markiere sie als [Platzhalterwert: was die Redaktion recherchieren muss].
- Schreibe aus fachlicher Kenntnis der Domäne (Digital Signage, KI am POS, Besucherlenkung, Content-Automatisierung), nicht aus behaupteter Aktualität: keine „jüngsten Studien", keine „letzte Woche"-Bezüge.

LÄNGE UND FORM: 500 bis 900 Wörter. Einstieg ohne Vorrede — der erste Absatz steht mitten im Thema. Der Schluss ist ein Gedanke, kein Fazit-Etikett.${
    redakteur
      ? `

STIMME: Du schreibst als „${redakteur.name}" (${redakteur.rolle}) — eine von mehreren klar als KI gekennzeichneten Autor:innen-Stimmen der Redaktion. Stilprofil: ${redakteur.stil} Das Stilprofil prägt Ton, Einstieg und Aufbau erkennbar; die REDAKTIONSREGELN oben bleiben trotzdem in jedem Punkt verbindlich.`
      : ""
  }`;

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
    `autor: ${redakteur ? redakteur.name : "Redaktion (KI-Entwurf)"}`,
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
  if (redakteur) console.log(`  Stimme:     ${redakteur.name} (${redakteur.rolle})`);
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


/* ── Kolumne ── */
// Legt die Kolumne der Woche an. Ohne --stichpunkte entsteht eine leere Vorlage
// zum Selberschreiben; mit --stichpunkte formuliert die KI daraus einen Rohtext
// in Ihrer Haltung, den Sie überarbeiten.
function naechsterWochentag(ziel) {
  const heute = new Date();
  const versatz = (ziel - heute.getDay() + 7) % 7;
  const datum = new Date(heute.getTime() + versatz * 86_400_000);
  return datum.toISOString().slice(0, 10);
}

const KOLUMNEN_SCHEMA = {
  type: "object",
  properties: {
    titel: { type: "string", description: "Headline als Aussage, 3 bis 8 Wörter, kein Doppelpunkt-Muster" },
    standfirst: { type: "string", description: "Genau ein Satz, der die Spannung benennt" },
    body_markdown: { type: "string", description: "Kolumnentext in Markdown, Absätze durch Leerzeilen. Höchstens eine Zwischenüberschrift mit ##, meist gar keine. Keine Listen, keine Links." },
  },
  required: ["titel", "standfirst", "body_markdown"],
  additionalProperties: false,
};

async function befehlKolumne(args) {
  const team = await ladeRedaktion();
  const autor = kolumnistFinden(team);
  if (!autor) {
    console.error("Keine menschliche Autorenstimme in content/redaktion.json hinterlegt.");
    process.exit(1);
  }
  if (autor.name === "Ihr Name") {
    console.error('Bitte zuerst den Namen in content/redaktion.json eintragen (Feld "name" der Kolumnen-Stimme).');
    process.exit(1);
  }

  const datum = typeof args.datum === "string" ? args.datum : naechsterWochentag(autor.wochentag ?? 5);
  const stichpunkte = typeof args.stichpunkte === "string" ? args.stichpunkte.trim() : "";
  const thema = typeof args.thema === "string" ? args.thema.trim() : "";

  let titel = thema || "Titel der Kolumne";
  let standfirst = "Ein Satz, der die Spannung benennt.";
  let text = `Hier steht Ihre Kolumne.\n\nSchreiben Sie, was Ihnen diese Woche aufgefallen ist — kritisch, aber freundlich und offen.\n`;

  if (stichpunkte) {
    const regeln = await contentFundamentals();
    const system = `Du formulierst den Rohentwurf einer wöchentlichen Kolumne für „Land des Vorsprungs", das österreichische Fachmedium für Künstliche Intelligenz und Digital Signage.

WICHTIG: Die Kolumne erscheint unter dem Namen einer realen Person (${autor.name}). Du schreibst keinen fertigen Text, sondern einen Rohentwurf aus deren Stichpunkten, den die Person anschließend überarbeitet und verantwortet. Bleibe deshalb eng an den Stichpunkten: Du formulierst aus, du erfindest keine Meinungen, keine Erlebnisse, keine Begegnungen und keine Beispiele, die nicht in den Stichpunkten stehen. Wo eine Anekdote oder ein Beleg fehlen würde, setze [Hier fehlt Ihr Beispiel] statt etwas zu erfinden.

HALTUNG DER KOLUMNE: ${autor.haltung}

REDAKTIONSREGELN (verbindlich):

${regeln}

FORM: 350 bis 600 Wörter — kürzer als ein Magazinbeitrag. Ich-Perspektive ist erlaubt und erwünscht, weil eine Person unterschreibt. Höchstens eine Zwischenüberschrift, meist keine. Der Schluss öffnet, statt abzuschließen: eine Frage, ein Einwand gegen die eigene These oder eine Einladung zur Gegenrede.`;

    const client = new Anthropic();
    process.stderr.write("Formuliere Rohentwurf aus Ihren Stichpunkten ");
    const tick = setInterval(() => process.stderr.write("·"), 1500);
    let nachricht;
    try {
      const stream = client.messages.stream({
        model: typeof args.modell === "string" ? args.modell : STANDARD_MODELL,
        max_tokens: 32000,
        thinking: { type: "adaptive" },
        system,
        messages: [{ role: "user", content: `Stichpunkte für die Kolumne dieser Woche:\n${stichpunkte}${thema ? `\n\nGewünschter Titel oder Thema: ${thema}` : ""}` }],
        output_config: { format: { type: "json_schema", schema: KOLUMNEN_SCHEMA } },
      });
      nachricht = await stream.finalMessage();
    } catch (err) {
      clearInterval(tick);
      process.stderr.write("\n");
      console.error(err instanceof Anthropic.AuthenticationError ? "Kein API-Zugang: ANTHROPIC_API_KEY in der .env prüfen." : err);
      process.exit(1);
    }
    clearInterval(tick);
    process.stderr.write("\n");
    const entwurf = JSON.parse(nachricht.content.find((b) => b.type === "text")?.text ?? "{}");
    titel = entwurf.titel;
    standfirst = entwurf.standfirst;
    text = entwurf.body_markdown.trim() + "\n";
  }

  const slug = `${datum}-kolumne-${slugify(titel)}`;
  const datei = path.join(ARTIKEL_DIR, `${slug}.md`);
  const kopf = [
    "---",
    `titel: ${titel}`,
    `standfirst: ${standfirst}`,
    `ressort: ${KOLUMNE_RESSORT}`,
    `format: ${autor.kolumne ?? "Kolumne"}`,
    `autor: ${autor.name}`,
    `datum: ${datum}`,
    "status: entwurf",
    "tags: Kolumne",
    "---",
    "",
  ].join("\n");
  await writeFile(datei, kopf + text);

  console.log(`\n✓ Kolumne angelegt: content/artikel/${slug}.md`);
  console.log(`  Erscheint am: ${datum}`);
  console.log(`  Titel:        ${titel}`);
  if (stichpunkte) {
    const { fehler, warnungen } = pruefeBeitrag({ meta: { titel, standfirst, ressort: KOLUMNE_RESSORT }, body: text });
    if (fehler.length || warnungen.length) {
      console.log("\nMarken-Prüfung:");
      for (const f of fehler) console.log(`  ✗ ${f}`);
      for (const w of warnungen) console.log(`  △ ${w}`);
    }
  }
  console.log("\nJetzt überarbeiten — in der Datei oder bequem in der Verwaltung: npm run admin");
}

/* ── Automatischer Lauf aus dem Themenplan ── */
const THEMENPLAN = path.join(ROOT, "content", "themenplan.md");

// Fallback, wenn der Themenplan leer ist: die Automation schlägt selbst ein Thema vor,
// das sich mit den bisherigen Beiträgen nicht überschneidet.
async function themaVorschlagen(modell) {
  const dateien = (await readdir(ARTIKEL_DIR)).filter((f) => f.endsWith(".md"));
  const titel = [];
  for (const f of dateien) {
    const { meta } = parseArticleFile(await readFile(path.join(ARTIKEL_DIR, f), "utf8"));
    if (meta.titel) titel.push(`${meta.titel} (${meta.ressort ?? "?"})`);
  }

  const client = new Anthropic();
  const antwort = await client.messages.create({
    model: modell,
    max_tokens: 2000,
    thinking: { type: "adaptive" },
    system: `Du planst Themen für „Land des Vorsprungs", das österreichische Fachmedium für Künstliche Intelligenz und Digital Signage. Schlage genau ein neues Beitragsthema vor: konkret, praxisnah, für Entscheider:innen relevant, ohne Überschneidung mit den bisherigen Beiträgen. Kein Aktualitätsbezug (keine Ereignisse, keine Studien), sondern ein zeitlos recherchierbares Sachthema.`,
    messages: [{ role: "user", content: `Bisherige Beiträge:\n${titel.map((t) => `- ${t}`).join("\n")}` }],
    output_config: {
      format: {
        type: "json_schema",
        schema: {
          type: "object",
          properties: {
            thema: { type: "string", description: "Arbeitstitel des Themas, 4 bis 10 Wörter" },
            ressort: { type: "string", enum: RESSORTS },
            format: { type: "string", enum: FORMATE },
          },
          required: ["thema", "ressort", "format"],
          additionalProperties: false,
        },
      },
    },
  });
  if (antwort.stop_reason !== "end_turn") throw new Error(`Themenvorschlag fehlgeschlagen (stop_reason: ${antwort.stop_reason})`);
  return JSON.parse(antwort.content.find((b) => b.type === "text")?.text ?? "{}");
}

async function befehlAuto(args) {
  const modell = typeof args.modell === "string" ? args.modell : STANDARD_MODELL;
  const redakteur = await waehleRedakteur(typeof args.redakteur === "string" ? args.redakteur : "");
  const plan = await readFile(THEMENPLAN, "utf8");
  const zeilen = plan.split("\n");
  const index = zeilen.findIndex((z) => /^- \[ \] .+/.test(z));

  let thema, ressort, format;
  let ausPlan = index !== -1;

  if (ausPlan) {
    [thema, ressort, format] = zeilen[index].replace(/^- \[ \] /, "").split("|").map((t) => t.trim());
  } else if (args.dry) {
    console.log("Themenplan leer — im Echtlauf würde die Automation ein Thema vorschlagen.");
    return;
  } else {
    console.log("Themenplan leer — Automation schlägt ein Thema vor …");
    ({ thema, ressort, format } = await themaVorschlagen(modell));
    console.log(`Vorschlag: ${thema} | ${ressort} | ${format}`);
  }

  if (args.dry) {
    console.log(`Nächstes Thema: ${thema}${ressort ? ` | ${ressort}` : ""}${format ? ` | ${format}` : ""} — Stimme: ${redakteur.name}`);
    return;
  }

  const slug = await erzeugeEntwurf({ thema, ressort: ressort ?? "", format: format ?? "", modell, redakteur });
  const eintrag = `- [x] ${thema}${ressort ? ` | ${ressort}` : ""}${format ? ` | ${format}` : ""} → ${slug}`;
  if (ausPlan) {
    zeilen[index] = eintrag;
  } else {
    zeilen.push(`${eintrag} (automatisch vorgeschlagen)`);
  }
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

/* ── Einstieg (nur bei direktem Aufruf, nicht beim Import aus der Verwaltung) ── */
const direktGestartet = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
const args = parseArgs(process.argv.slice(3));
const befehl = direktGestartet ? process.argv[2] : "__import__";

switch (befehl) {
  case "__import__":
    break;
  case "neu":
    await befehlNeu(args);
    break;
  case "auto":
    await befehlAuto(args);
    break;
  case "kolumne":
    await befehlKolumne(args);
    break;
  case "pruefen":
    await befehlPruefen(args._, Boolean(args.freigegeben));
    break;
  case "liste":
    await befehlListe();
    break;
  default:
    console.log(`Redaktionstool — Land des Vorsprungs

  npm run neu -- --thema "…" [--ressort "…"] [--format "…"] [--notizen "…"] [--redakteur "Name"]
  node tool/redaktion.mjs auto [--dry]   (oberstes offenes Thema aus dem Themenplan; leer → eigener Vorschlag)
  npm run kolumne [-- --stichpunkte "…"] [--thema "…"] [--datum JJJJ-MM-TT]
  npm run pruefen [-- datei.md] [--freigegeben]
  npm run liste

Ressorts: ${RESSORTS.join(" · ")}
Formate:  ${FORMATE.join(" · ")}`);
}
