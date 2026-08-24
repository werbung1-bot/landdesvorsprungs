#!/usr/bin/env node
// Redaktions-Verwaltung für Land des Vorsprungs.
//
//   npm run admin   →  http://localhost:4874
//
// Zeigt alle Beiträge nach Status, erlaubt Bearbeiten, Freigeben, Verwerfen
// und Zurückziehen. Nur freigegebene Beiträge erscheinen auf der Website.

import { createServer } from "node:http";
import { execFile } from "node:child_process";
import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { esc, parseArticleFile } from "../scripts/markdown.mjs";
import { loadArticles, istFreigegeben, istKolumne, vorschauSeite } from "../scripts/build.mjs";
import { pruefeBeitrag } from "./redaktion.mjs";

const ausfuehren = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARTIKEL_DIR = path.join(ROOT, "content", "artikel");
const DIST = path.join(ROOT, "dist");
const PORT = Number(process.env.ADMIN_PORT ?? 4874);

const FELD_REIHENFOLGE = ["titel", "standfirst", "ressort", "format", "autor", "datum", "status", "tags", "bild", "generator"];

/* ── Beitragsdatei lesen und schreiben ── */
async function beitragLesen(slug) {
  const datei = path.join(ARTIKEL_DIR, `${slug}.md`);
  return { datei, ...parseArticleFile(await readFile(datei, "utf8")) };
}

async function beitragSchreiben(slug, meta, body) {
  const schluessel = [...FELD_REIHENFOLGE.filter((k) => k in meta), ...Object.keys(meta).filter((k) => !FELD_REIHENFOLGE.includes(k))];
  const kopf = ["---", ...schluessel.map((k) => `${k}: ${meta[k]}`), "---", ""].join("\n");
  await writeFile(path.join(ARTIKEL_DIR, `${slug}.md`), kopf + body.trim() + "\n");
}

async function statusSetzen(slug, status) {
  const { meta, body } = await beitragLesen(slug);
  meta.status = status;
  await beitragSchreiben(slug, meta, body);
}

/* ── Git & Build ── */
const git = (...args) => ausfuehren("git", args, { cwd: ROOT });

async function offeneAenderungen() {
  const { stdout } = await git("status", "--porcelain", "content/");
  return stdout.trim().split("\n").filter(Boolean).length;
}

async function bauen() {
  return ausfuehren("node", ["scripts/build.mjs"], { cwd: ROOT });
}

/* ── Kolumne der Woche ── */
const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];

// Kalenderwoche nach ISO 8601 — zwei Kolumnen derselben Woche gelten als dieselbe Ausgabe.
function kalenderwoche(datum) {
  const d = new Date(Date.UTC(datum.getFullYear(), datum.getMonth(), datum.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const jahresbeginn = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return `${d.getUTCFullYear()}-${Math.ceil(((d - jahresbeginn) / 86400000 + 1) / 7)}`;
}

function kolumnenStand(alle, kolumnist) {
  if (!kolumnist) return null;
  const dieseWoche = kalenderwoche(new Date());
  const kolumnen = alle.filter(istKolumne);
  const aktuell = kolumnen.find((a) => a.datum && kalenderwoche(new Date(a.datum)) === dieseWoche);
  return {
    kolumnist,
    tag: TAGE[kolumnist.wochentag ?? 5],
    reihe: kolumnist.kolumne ?? "Kolumne",
    aktuell,
    letzte: kolumnen.filter(istFreigegeben)[0] ?? null,
  };
}

/* ── Ansicht ── */
const STIL = `
:root { color-scheme: light; }
* { box-sizing: border-box; }
body { margin: 0; background: #fbfaf8; color: #171c21; font-family: Archivo, "Helvetica Neue", Helvetica, sans-serif; font-size: 15px; line-height: 1.4; }
a { color: #0b4bd4; }
.kopf { position: sticky; top: 0; z-index: 10; background: rgba(251,250,248,.94); backdrop-filter: saturate(140%) blur(14px); border-bottom: 1px solid #e3e0d9; }
.kopf .innen, .haupt { max-width: 1080px; margin: 0 auto; padding: 0 28px; }
.kopf .innen { height: 68px; display: flex; align-items: center; gap: 16px; }
.marke { display: flex; align-items: center; gap: 10px; text-decoration: none; }
.fahne { display: flex; flex-direction: column; width: 8px; height: 34px; }
.fahne i { flex: 1; background: #e4002b; }
.fahne i:nth-child(2) { background: #fff; border-left: 1px solid #e3e0d9; border-right: 1px solid #e3e0d9; }
.wort { font-weight: 800; text-transform: uppercase; letter-spacing: -.035em; font-size: 15px; line-height: 1.02; }
.kopf .rolle { font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #6b7783; }
.kopf .rechts { margin-left: auto; display: flex; align-items: center; gap: 10px; }
.haupt { padding: 32px 28px 96px; }
h1 { font-size: 38px; font-weight: 800; letter-spacing: -.035em; line-height: 1.08; margin: 0 0 8px; }
h2 { font-size: 21px; font-weight: 800; letter-spacing: -.02em; margin: 0; }
.zahlen { display: flex; gap: 28px; margin: 24px 0 40px; padding-top: 14px; border-top: 2px solid #0c1013; }
.zahl b { display: block; font-size: 31px; font-weight: 800; letter-spacing: -.03em; line-height: 1; }
.zahl span { font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #6b7783; }
.abschnitt { margin-top: 44px; }
.abschnitt > .titelzeile { display: flex; align-items: baseline; gap: 12px; border-top: 2px solid #0c1013; padding-top: 12px; margin-bottom: 20px; }
.kicker { font-family: ui-monospace, Menlo, monospace; font-size: 11px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: #e4002b; }
.karte { background: #fff; border: 1px solid #e3e0d9; border-radius: 5px; padding: 22px 24px; margin-bottom: 16px; }
.karte .meta { font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #6b7783; margin-bottom: 10px; display: flex; flex-wrap: wrap; gap: 8px; }
.karte h3 { font-size: 25px; font-weight: 800; letter-spacing: -.03em; line-height: 1.14; margin: 0 0 8px; }
.karte .stand { font-family: Georgia, serif; font-size: 16px; line-height: 1.6; color: #48535d; margin: 0 0 16px; }
.knopf { display: inline-flex; align-items: center; justify-content: center; gap: 6px; font-family: inherit; font-weight: 600; font-size: 14px; line-height: 1; padding: 10px 18px; border-radius: 3px; border: 1px solid transparent; cursor: pointer; text-decoration: none; }
.knopf:active { transform: scale(.985); }
.k-primaer { background: #1f8a63; color: #fff; }
.k-primaer:hover { background: #10513b; }
.k-rot { background: #e4002b; color: #fff; }
.k-rot:hover { background: #b80d26; }
.k-rand { background: transparent; color: #0c1013; border-color: #0c1013; }
.k-rand:hover { background: #0c1013; color: #fbfaf8; }
.k-leise { background: transparent; color: #48535d; border-color: #c3cbd3; }
.k-leise:hover { background: #eff2f5; }
.k-klein { padding: 6px 12px; font-size: 13px; }
.reihe { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hinweis { border-radius: 5px; padding: 12px 16px; font-size: 13px; line-height: 1.5; margin: 12px 0; }
.h-warn { background: #fcf0d9; color: #2a3239; }
.h-ok { background: #e1f2ea; color: #10513b; }
.h-info { background: #e5edff; color: #0a3aa8; }
.h-titel { font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; display: block; margin-bottom: 4px; }
details { margin-top: 14px; }
summary { cursor: pointer; font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #6b7783; }
label { display: block; font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: #6b7783; margin: 14px 0 5px; }
input[type=text], textarea, select { width: 100%; font-family: inherit; font-size: 15px; padding: 10px 12px; border: 1px solid #c3cbd3; border-radius: 3px; background: #fff; color: #171c21; }
textarea { font-family: Georgia, serif; line-height: 1.6; resize: vertical; }
input:focus, textarea:focus, select:focus { outline: 2px solid #0b5fff; outline-offset: 1px; border-color: #0b5fff; }
.liste { border-top: 1px solid #e3e0d9; }
.zeile { display: flex; align-items: center; gap: 14px; padding: 13px 0; border-bottom: 1px solid #e3e0d9; }
.zeile .t { font-weight: 700; letter-spacing: -.01em; }
.zeile .d { font-family: ui-monospace, Menlo, monospace; font-size: 11px; color: #6b7783; text-transform: uppercase; letter-spacing: .06em; white-space: nowrap; }
.zeile .rest { margin-left: auto; display: flex; gap: 8px; }
.leer { font-family: Georgia, serif; font-size: 16px; color: #6b7783; padding: 8px 0 20px; }
.kolumne-streifen { background: #0c1013; color: #fbfaf8; border-radius: 5px; padding: 22px 24px; margin: 0 0 40px; display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
.kolumne-streifen .ks-reihe { font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #f4425f; display: block; margin-bottom: 6px; }
.kolumne-streifen .ks-haupt { flex: 1; min-width: 260px; }
.kolumne-streifen .ks-titel { display: block; font-size: 21px; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; }
.kolumne-streifen .ks-unter { display: block; font-family: Georgia, serif; font-size: 14px; line-height: 1.5; color: #9aa6b1; margin-top: 6px; }
.kolumne-streifen .knopf.k-inv { background: #fbfaf8; color: #0c1013; }
.kolumne-streifen .knopf.k-inv:hover { background: #fff; }
.kolumne-streifen code { background: rgba(255,255,255,.1); padding: 2px 6px; border-radius: 3px; font-size: 12px; }
.fuss { margin-top: 56px; padding-top: 16px; border-top: 1px solid #e3e0d9; font-family: ui-monospace, Menlo, monospace; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #98a3ae; }
`;

const SKRIPT = `
async function tun(pfad, daten, knopf) {
  if (knopf) { knopf.disabled = true; knopf.textContent = "…"; }
  const antwort = await fetch(pfad, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(daten) });
  const ergebnis = await antwort.json().catch(() => ({}));
  if (!antwort.ok) { alert(ergebnis.fehler || "Aktion fehlgeschlagen"); location.reload(); return; }
  if (ergebnis.melden) alert(ergebnis.melden);
  location.reload();
}
function freigeben(slug, el) { tun("/api/status", { slug, status: "veröffentlicht" }, el); }
function verwerfen(slug, el) { if (confirm("Diesen Entwurf verwerfen? Er verschwindet aus der Liste, die Datei bleibt erhalten.")) tun("/api/status", { slug, status: "verworfen" }, el); }
function zurueckholen(slug, el) { tun("/api/status", { slug, status: "entwurf" }, el); }
function zurueckziehen(slug, el) { if (confirm("Beitrag von der Website zurückziehen?")) tun("/api/status", { slug, status: "entwurf" }, el); }
function speichern(slug, el) {
  const f = document.getElementById("form-" + slug);
  tun("/api/speichern", { slug, titel: f.titel.value, standfirst: f.standfirst.value, autor: f.autor.value, body: f.body.value }, el);
}
function aktualisieren(el) { tun("/api/aktualisieren", {}, el); }
function veroeffentlichen(el) { tun("/api/veroeffentlichen", {}, el); }
`;

function pruefBericht(meta, body) {
  const { fehler, warnungen } = pruefeBeitrag({ meta, body });
  if (!fehler.length && !warnungen.length) {
    return `<div class="hinweis h-ok"><span class="h-titel">Marken-Prüfung</span>Keine Beanstandungen.</div>`;
  }
  const zeilen = [...fehler.map((f) => `✗ ${esc(f)}`), ...warnungen.map((w) => `△ ${esc(w)}`)];
  return `<div class="hinweis ${fehler.length ? "h-warn" : "h-info"}"><span class="h-titel">Marken-Prüfung</span>${zeilen.join("<br>")}</div>`;
}

function entwurfsKarte(a, team) {
  const roh = a.rohtext;
  return `
<article class="karte">
  <div class="meta">
    <span>${esc(a.ressort)}</span><span>·</span><span>${esc(a.format || "—")}</span><span>·</span>
    <span>${esc(a.datumText)}</span><span>·</span><span>${esc(a.lesezeit)}</span>
  </div>
  <h3>${esc(a.titel)}</h3>
  <p class="stand">${esc(a.standfirst)}</p>
  ${pruefBericht({ titel: a.titel, standfirst: a.standfirst, ressort: a.ressort }, roh)}
  <div class="reihe">
    <button class="knopf k-primaer" onclick="freigeben('${a.slug}', this)">Freigeben und veröffentlichen</button>
    <a class="knopf k-rand" href="/vorschau/${a.slug}/" target="_blank" rel="noopener">Vorschau im Layout</a>
    <button class="knopf k-leise" onclick="verwerfen('${a.slug}', this)">Verwerfen</button>
  </div>
  <details>
    <summary>Bearbeiten</summary>
    <form id="form-${a.slug}" onsubmit="return false">
      <label for="t-${a.slug}">Titel</label>
      <input id="t-${a.slug}" type="text" name="titel" value="${esc(a.titel)}">
      <label for="s-${a.slug}">Standfirst</label>
      <input id="s-${a.slug}" type="text" name="standfirst" value="${esc(a.standfirst)}">
      <label for="a-${a.slug}">Autorenstimme</label>
      <select id="a-${a.slug}" name="autor">
        ${["Redaktion", ...team.map((p) => p.name)]
          .map((n) => `<option value="${esc(n)}"${n === a.autor ? " selected" : ""}>${esc(n)}</option>`)
          .join("")}
      </select>
      <label for="b-${a.slug}">Text (Markdown)</label>
      <textarea id="b-${a.slug}" name="body" rows="18">${esc(roh)}</textarea>
      <div class="reihe" style="margin-top:14px">
        <button class="knopf k-rand" onclick="speichern('${a.slug}', this)">Änderungen speichern</button>
      </div>
    </form>
  </details>
</article>`;
}

function kolumnenStreifen(k) {
  const offenerName = k.kolumnist.name === "Ihr Name";
  if (offenerName) {
    return `<div class="kolumne-streifen">
      <span class="ks-haupt">
        <span class="ks-reihe">${esc(k.reihe)} · Ihre Kolumne</span>
        <span class="ks-titel">Noch fehlt Ihr Name</span>
        <span class="ks-unter">Tragen Sie ihn in <code>content/redaktion.json</code> ein (Feld „name“ der Kolumnen-Stimme), dann steht die wöchentliche Kolumne bereit.</span>
      </span>
    </div>`;
  }
  if (k.aktuell) {
    const fertig = k.aktuell.status === "veröffentlicht";
    return `<div class="kolumne-streifen">
      <span class="ks-haupt">
        <span class="ks-reihe">${esc(k.reihe)} · Diese Woche</span>
        <span class="ks-titel">${esc(k.aktuell.titel)}</span>
        <span class="ks-unter">${fertig ? "Veröffentlicht." : "Entwurf liegt vor — unten zur Freigabe."}</span>
      </span>
      <a class="knopf k-inv" href="/vorschau/${k.aktuell.slug}/" target="_blank" rel="noopener">Ansehen</a>
    </div>`;
  }
  return `<div class="kolumne-streifen">
    <span class="ks-haupt">
      <span class="ks-reihe">${esc(k.reihe)} · Diese Woche</span>
      <span class="ks-titel">Ihre Kolumne fehlt noch</span>
      <span class="ks-unter">Erscheint ${esc(k.tag)}s. Anlegen mit <code>npm run kolumne</code> — leere Vorlage zum Selberschreiben, oder <code>npm run kolumne -- --stichpunkte "…"</code> für einen Rohentwurf aus Ihren Notizen.</span>
    </span>
  </div>`;
}

function seite({ entwuerfe, freigegeben, verworfen, team, offen, kolumne }) {
  return `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Redaktions-Verwaltung — Land des Vorsprungs</title>
<style>${STIL}</style></head>
<body>
<header class="kopf"><div class="innen">
  <span class="marke"><span class="fahne" aria-hidden="true"><i></i><i></i><i></i></span>
  <span class="wort">Land des<br>Vorsprungs</span></span>
  <span class="rolle">Redaktions-Verwaltung</span>
  <span class="rechts">
    <button class="knopf k-leise k-klein" onclick="aktualisieren(this)">Neue Entwürfe holen</button>
    <a class="knopf k-leise k-klein" href="https://werbung1-bot.github.io/landdesvorsprungs/" target="_blank" rel="noopener">Website ansehen</a>
  </span>
</div></header>

<main class="haupt">
  <h1>Was heute zur Freigabe ansteht</h1>
  <div class="zahlen">
    <span class="zahl"><b>${entwuerfe.length}</b><span>warten auf Freigabe</span></span>
    <span class="zahl"><b>${freigegeben.length}</b><span>veröffentlicht</span></span>
    <span class="zahl"><b>${verworfen.length}</b><span>verworfen</span></span>
  </div>

  ${
    offen
      ? `<div class="hinweis h-info" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
    <span><span class="h-titel">Nicht übertragen</span>${offen} Änderung(en) sind noch nicht auf der Website.</span>
    <button class="knopf k-rot k-klein" style="margin-left:auto" onclick="veroeffentlichen(this)">Jetzt auf die Website übertragen</button>
  </div>`
      : ""
  }

  ${kolumne ? kolumnenStreifen(kolumne) : ""}

  <section class="abschnitt">
    <div class="titelzeile"><span class="kicker">Zur Freigabe</span><h2>Entwürfe</h2></div>
    ${entwuerfe.length ? entwuerfe.map((a) => entwurfsKarte(a, team)).join("\n") : `<p class="leer">Nichts offen — alle Entwürfe sind bearbeitet. Der nächste erscheint automatisch morgen früh.</p>`}
  </section>

  <section class="abschnitt">
    <div class="titelzeile"><span class="kicker" style="color:#6b7783">Live</span><h2>Auf der Website</h2></div>
    <div class="liste">
      ${
        freigegeben.length
          ? freigegeben
              .map(
                (a) => `<div class="zeile">
        <span class="d">${esc(a.datumText)}</span>
        <span class="t">${esc(a.titel)}</span>
        <span class="d">${esc(a.autor)}</span>
        <span class="rest">
          <a class="knopf k-leise k-klein" href="/vorschau/${a.slug}/" target="_blank" rel="noopener">Ansehen</a>
          <button class="knopf k-leise k-klein" onclick="zurueckziehen('${a.slug}', this)">Zurückziehen</button>
        </span>
      </div>`
              )
              .join("\n")
          : `<p class="leer">Noch nichts veröffentlicht.</p>`
      }
    </div>
  </section>

  ${
    verworfen.length
      ? `<section class="abschnitt">
    <div class="titelzeile"><span class="kicker" style="color:#6b7783">Papierkorb</span><h2>Verworfen</h2></div>
    <div class="liste">
      ${verworfen
        .map(
          (a) => `<div class="zeile">
        <span class="d">${esc(a.datumText)}</span>
        <span class="t" style="font-weight:500;color:#6b7783">${esc(a.titel)}</span>
        <span class="rest"><button class="knopf k-leise k-klein" onclick="zurueckholen('${a.slug}', this)">Zurückholen</button></span>
      </div>`
        )
        .join("\n")}
    </div>
  </section>`
      : ""
  }

  <p class="fuss">Nur freigegebene Beiträge erscheinen auf der Website · Entwürfe bleiben unveröffentlicht</p>
</main>
<script>${SKRIPT}</script>
</body></html>`;
}

/* ── Server ── */
const TYPEN = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".json": "application/json; charset=utf-8" };

function json(res, code, daten) {
  res.writeHead(code, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(daten));
}

async function koerper(req) {
  const teile = [];
  for await (const stueck of req) teile.push(stueck);
  return JSON.parse(Buffer.concat(teile).toString() || "{}");
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const pfad = decodeURIComponent(url.pathname);

  try {
    // Aktionen
    if (req.method === "POST") {
      const daten = await koerper(req);

      if (pfad === "/api/status") {
        await statusSetzen(daten.slug, daten.status);
        if (daten.status === "veröffentlicht") {
          await bauen();
          return json(res, 200, { ok: true, melden: `Freigegeben. Mit „Jetzt auf die Website übertragen“ wird der Beitrag online gestellt.` });
        }
        return json(res, 200, { ok: true });
      }

      if (pfad === "/api/speichern") {
        const { meta, body } = await beitragLesen(daten.slug);
        meta.titel = daten.titel.trim();
        meta.standfirst = daten.standfirst.trim();
        meta.autor = daten.autor.trim();
        await beitragSchreiben(daten.slug, meta, daten.body);
        return json(res, 200, { ok: true });
      }

      if (pfad === "/api/aktualisieren") {
        const { stdout } = await git("pull", "--rebase");
        return json(res, 200, { ok: true, melden: stdout.includes("up to date") ? "Keine neuen Entwürfe." : "Neue Entwürfe geholt." });
      }

      if (pfad === "/api/veroeffentlichen") {
        await bauen();
        await git("add", "content/");
        const status = await git("status", "--porcelain", "content/");
        if (!status.stdout.trim()) return json(res, 200, { ok: true, melden: "Nichts zu übertragen." });
        await git("commit", "-m", "Redaktion: Freigaben");
        await git("pull", "--rebase");
        await git("push");
        return json(res, 200, { ok: true, melden: "Übertragen. Die Website wird in ein bis zwei Minuten aktualisiert." });
      }

      return json(res, 404, { fehler: "Unbekannte Aktion" });
    }

    // Vorschau eines Beitrags im echten Layout
    const vorschau = pfad.match(/^\/vorschau\/([^/]+)\/?$/);
    if (vorschau) {
      const html = await vorschauSeite(vorschau[1]);
      if (!html) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        return res.end("Beitrag nicht gefunden");
      }
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      return res.end(html);
    }

    // Übersicht
    if (pfad === "/" || pfad === "/index.html") {
      const alle = await loadArticles();
      const team = JSON.parse(await readFile(path.join(ROOT, "content", "redaktion.json"), "utf8"));
      const html = seite({
        entwuerfe: alle.filter((a) => a.status === "entwurf"),
        freigegeben: alle.filter(istFreigegeben),
        verworfen: alle.filter((a) => a.status === "verworfen"),
        team,
        offen: await offeneAenderungen(),
        kolumne: kolumnenStand(alle, team.find((p) => p.mensch) ?? null),
      });
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
      return res.end(html);
    }

    // Alles Übrige aus dist/ (Bilder, Stylesheets, gebaute Seiten der Vorschau)
    let datei = pfad.endsWith("/") ? `${pfad}index.html` : pfad;
    const ziel = path.normalize(path.join(DIST, datei));
    if (!ziel.startsWith(DIST)) {
      res.writeHead(403).end("Verboten");
      return;
    }
    const inhalt = await readFile(ziel);
    res.writeHead(200, { "content-type": TYPEN[path.extname(ziel)] ?? "application/octet-stream", "cache-control": "no-store" });
    res.end(inhalt);
  } catch (err) {
    if (err?.code === "ENOENT") {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      return res.end("Nicht gefunden");
    }
    console.error(err);
    if (req.method === "POST") return json(res, 500, { fehler: String(err.stderr || err.message || err).slice(0, 400) });
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end("Fehler");
  }
});

server.listen(PORT, async () => {
  const alle = await loadArticles().catch(() => []);
  const offen = alle.filter((a) => a.status === "entwurf").length;
  console.log(`\nRedaktions-Verwaltung: http://localhost:${PORT}`);
  console.log(offen ? `${offen} Entwurf/Entwürfe warten auf Freigabe.\n` : "Derzeit keine offenen Entwürfe.\n");
});
