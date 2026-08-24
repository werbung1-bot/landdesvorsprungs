// Statischer Site-Generator für Land des Vorsprungs.
// Liest content/artikel/*.md, rendert dist/ auf Basis des Design-Systems.
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { formatDate, markdownToHtml, parseArticleFile, readingTime, esc } from "./markdown.mjs";
import { articleCard, detailList, mediaFrame, newsletter, newsletterScript, note, page, sectionHeading, RESSORTS } from "./templates.mjs";
import { artikelBild, podcastArtwork } from "./bilder.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

/* ── Inhalte laden ── */
// Lädt alle Beiträge samt Status. Die Website rendert nur freigegebene —
// Entwürfe sind ausschließlich in der Redaktions-Verwaltung sichtbar.
export async function loadArticles() {
  const dir = path.join(ROOT, "content", "artikel");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".md")).sort().reverse();
  const articles = [];
  for (const file of files) {
    const source = await readFile(path.join(dir, file), "utf8");
    const { meta, body } = parseArticleFile(source);
    if (!meta.titel) {
      console.warn(`⚠ ${file}: kein Titel im Frontmatter — übersprungen`);
      continue;
    }
    articles.push({
      slug: file.replace(/\.md$/, ""),
      titel: meta.titel,
      standfirst: meta.standfirst ?? "",
      ressort: meta.ressort ?? "Digital Signage",
      format: meta.format ?? "",
      autor: meta.autor ?? "Redaktion",
      datum: meta.datum ?? "",
      datumText: formatDate(meta.datum ?? ""),
      status: (meta.status ?? "entwurf").toLowerCase(),
      tags: (meta.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean),
      generator: meta.generator ?? "",
      bild: meta.bild ?? "",
      lesezeit: readingTime(body),
      html: markdownToHtml(body),
      rohtext: body,
      meta,
    });
  }
  // Neueste zuerst; bei gleichem Datum entscheidet der Slug.
  return articles.sort((a, b) => b.datum.localeCompare(a.datum) || a.slug.localeCompare(b.slug));
}

export const istFreigegeben = (a) => a.status === "veröffentlicht";

/* ── Bildzuweisung: kuratierter Fotopool, deterministisch je Ressort ── */
function fotosZuweisen(articles, manifest) {
  const alleEintraege = Object.values(manifest).flat();
  const zaehler = {};
  // Älteste zuerst, damit neue Beiträge bestehende Zuordnungen nicht verschieben.
  for (const a of [...articles].reverse()) {
    if (a.bild) {
      a.foto = alleEintraege.find((e) => e.datei === a.bild) ?? { datei: a.bild, alt: "", credit: "" };
      continue;
    }
    const pool = manifest[a.ressort] ?? [];
    if (!pool.length) continue; // Fallback: generatives Signage-Raster
    const i = (zaehler[a.ressort] = (zaehler[a.ressort] ?? -1) + 1);
    a.foto = pool[i % pool.length];
  }
}

const bildPfad = (a, rel) => (a.foto ? `${rel}assets/fotos/${a.foto.datei}` : `${rel}assets/bilder/${a.slug}.svg`);

function autorenKasten(a, team, rel = "../../") {
  const p = team.find((t) => t.name === a.autor);
  if (!p) return "";
  return `
      <div style="border-top: var(--rule-weight-strong) solid var(--border-strong); padding-top: var(--space-5); margin-top: var(--space-9)">
        <span class="lv-kicker" style="color: var(--text-muted)">Über ${esc(p.anrede)}</span>
        <p style="margin-top: var(--space-4); font-family: var(--font-ui); font-size: var(--size-14); color: var(--text-body)"><strong>${esc(p.name)}</strong> · ${esc(p.rolle)}</p>
        <p style="margin-top: var(--space-3); font-family: var(--font-serif); font-size: var(--size-14); line-height: var(--leading-relaxed); color: var(--text-secondary)">${esc(p.bio)} <a href="${rel}ueber/index.html#redaktion">Wie diese Redaktion arbeitet</a></p>
      </div>`;
}


/* ── Kolumne: eigene Form, ohne Symbolbild, mit Einladung zur Gegenrede ── */
export const istKolumne = (a) => a.ressort === "Kolumne";

function kolumnenSeite(a, articles, team) {
  const rel = "../../";
  const p = team.find((t) => t.name === a.autor);
  const reihe = a.format || "Kolumne";
  const weitere = articles.filter((x) => x.slug !== a.slug && istKolumne(x)).slice(0, 3);

  return page({
    rel,
    current: "magazin",
    title: `${a.titel} — ${reihe} · Land des Vorsprungs`,
    description: a.standfirst || a.titel,
    body: `
<article class="wrap kolumne">
  <nav class="breadcrumb" aria-label="Pfad">
    <a href="${rel}magazin/index.html">Magazin</a>
    <span class="sep">/</span>
    <a href="${rel}magazin/index.html?thema=Kolumne">Kolumne</a>
    <span class="sep">/</span>
    <span class="current">${esc(reihe)}</span>
  </nav>

  <header class="kolumne-kopf">
    <span class="kolumne-reihe">${esc(reihe)}</span>
    <h1>${esc(a.titel)}</h1>
    <p class="lv-lead">${esc(a.standfirst)}</p>
    <div class="kolumne-signatur">
      <span class="ks-strich" aria-hidden="true"></span>
      <span class="ks-text">
        <b>${esc(a.autor)}</b>
        ${p ? `<span>${esc(p.bio.split(".")[0])}</span>` : ""}
      </span>
      <span class="ks-datum">${esc(a.datumText)} · ${esc(a.lesezeit)}</span>
    </div>
  </header>

  <div class="kolumne-text">
    ${a.html}
  </div>

  <aside class="kolumne-echo">
    <span class="lv-kicker">Gegenrede</span>
    <p>Sie sehen das anders? Diese Kolumne ist als Anfang eines Gesprächs gedacht, nicht als Schlusswort. Antworten erreichen die Redaktion über die <a href="${rel}netzwerk/index.html#partner">Netzwerk-Seite</a> — die überzeugendsten Einwände erscheinen hier.</p>
  </aside>

  ${
    weitere.length
      ? `<section class="kolumne-weitere">
    <div class="lv-rule"></div>
    <span class="lv-kicker" style="color: var(--text-muted); display:block; margin:var(--space-5) 0 var(--space-6)">Frühere Kolumnen</span>
    <div class="grid-3">
      ${weitere.map((x) => articleCard(x, rel)).join("\n      ")}
    </div>
  </section>`
      : ""
  }
</article>

<section class="wrap section">
  ${newsletter({ light: true, title: "Den Zwischenruf nicht verpassen", description: "Der Vorsprung-Brief bündelt donnerstags die Woche — samt Hinweis auf die Kolumne." })}
</section>`,
    extraScript: newsletterScript,
  });
}

function kolumnenBand(a, rel, team) {
  const p = team.find((t) => t.name === a.autor);
  const reihe = a.format || "Kolumne";
  return `
<section class="kolumne-band">
  <div class="wrap">
    <a class="kb-inhalt" href="${rel}artikel/${a.slug}/index.html">
      <span class="kb-reihe">${esc(reihe)} · Die Kolumne</span>
      <h2>${esc(a.titel)}</h2>
      <p class="kb-stand">${esc(a.standfirst)}</p>
      <span class="kb-signatur">${esc(a.autor)}${p ? ` · ${esc(p.rolle)}` : ""} · ${esc(a.datumText)}</span>
    </a>
  </div>
</section>`;
}

/* ── Seiten ── */

function homePage(alleFreigegeben, team) {
  const rel = "./";
  const kolumne = alleFreigegeben.find(istKolumne);
  const articles = alleFreigegeben.filter((a) => !istKolumne(a));
  const [lead, ...rest] = articles;
  const asideItems = rest.slice(0, 3);
  const gridItems = articles.slice(0, 3);

  const body = `
<section class="wrap motto">
  <h1>Land der Berge. Land der Screens. <br><span class="marke">Land des Vorsprungs.</span></h1>
  <p class="lv-lead">Wo aus Bildschirmen intelligente Touchpoints werden: Analysen, Praxis und Netzwerk für die visuelle und digitale Zukunft der österreichischen Wirtschaft.</p>
</section>

<section class="wrap section">
  <div class="issue-row">
    <span class="lv-kicker">Ausgabe vom ${esc(articles[0].datumText)}</span>
    <div class="line"></div>
    <span class="lv-kicker" style="color: var(--text-muted)">Es schreibt: ${esc(articles[0].autor)}</span>
    <span class="badge badge--accent-soft">Vorschau</span>
  </div>
  <div class="lead-grid">
    ${articleCard(lead, rel, { layout: "feature" })}
    <div class="lead-aside">
      <span class="lv-kicker" style="color: var(--text-muted)">Aktuell</span>
      ${asideItems.map((a) => `<div class="aside-item">${articleCard(a, rel, { layout: "row", standfirst: false })}</div>`).join("\n      ")}
      <a class="btn btn--link" href="${rel}magazin/index.html">Alle Beiträge ansehen</a>
    </div>
  </div>
</section>

<section class="wrap section">
  ${sectionHeading({
    kicker: "Schwerpunkte",
    title: "Wo KI auf Screens trifft",
    description: "Case Studies, Marktanalysen und Leitfäden aus Handel, Tourismus, Industrie und Verwaltung.",
    action: `<a class="btn btn--secondary btn--sm" href="${rel}magazin/index.html">Zum Magazin</a>`,
  })}
  <div class="tag-row" style="margin: var(--space-7) 0 var(--space-9)">
    ${RESSORTS.filter((r) => r !== "In eigener Sache").map((r) => `<a class="tag" href="${rel}magazin/index.html?thema=${encodeURIComponent(r)}">${esc(r)}</a>`).join("\n    ")}
  </div>
  <div class="grid-3">
    ${gridItems.map((a) => articleCard(a, rel)).join("\n    ")}
  </div>
</section>

${kolumne ? kolumnenBand(kolumne, rel, team) : ""}

<section class="wrap section">
  <div class="split-2">
    <div style="display: flex; flex-direction: column; gap: var(--space-6)">
      <span class="lv-kicker">Vorsprung im Gespräch</span>
      <h2 style="font-size: var(--size-38)">Die Stimmen des Wandels</h2>
      <p class="lv-lead" style="font-size: var(--size-18)">20 bis 30 Minuten mit CMOs, Innovation-Leadern, KI-Entwickler:innen und Signage-Profis aus Österreich.</p>
      ${note("Status", "Die ersten Folgen sind in Produktion. Erscheint alle zwei Wochen, donnerstags.")}
      <div><a class="btn btn--secondary" href="${rel}podcast/index.html">Zum Podcast</a></div>
    </div>
    <div>
      ${mediaFrame({ ratio: "1 / 1", dark: true, src: `${rel}assets/bilder/podcast-artwork.svg` })}
    </div>
  </div>
</section>

<section class="wrap section">
  ${newsletter({ id: "brief" })}
</section>`;

  return page({
    rel,
    current: "start",
    title: "Land des Vorsprungs — KI & Digital Signage in Österreich",
    description: "Die unabhängige österreichische Medien- und Netzwerkplattform an der Schnittstelle von Künstlicher Intelligenz und Digital Signage.",
    body,
    extraScript: newsletterScript,
  });
}

function magazinPage(articles) {
  const rel = "../";
  const body = `
<section class="wrap section">
  ${sectionHeading({
    kicker: "Das Magazin",
    title: "Wissens-Hub",
    description: "Case Studies, Marktanalysen, Interviews und Trendberichte — übersetzt in wirtschaftlichen Nutzen.",
    tag: "h1",
  })}
  <div class="tag-row" style="margin: var(--space-8) 0 var(--space-9)">
    <button class="tag" data-thema="Alle Themen" aria-pressed="true" type="button">Alle Themen</button>
    ${RESSORTS.map((r) => `<button class="tag" data-thema="${esc(r)}" aria-pressed="false" type="button">${esc(r)}</button>`).join("\n    ")}
  </div>
  <div class="grid-3" id="artikel-grid">
    ${articles.map((a) => articleCard(a, rel)).join("\n    ")}
  </div>
  <p class="lv-lead" id="leer-hinweis" hidden style="padding-top: var(--space-9)">In diesem Ressort liegen noch keine Beiträge vor.</p>
</section>`;

  const filterScript = `
<script>
(function () {
  var tags = Array.from(document.querySelectorAll(".tag[data-thema]"));
  var cards = Array.from(document.querySelectorAll("#artikel-grid .article-card"));
  var empty = document.getElementById("leer-hinweis");
  function apply(thema) {
    tags.forEach(function (t) { t.setAttribute("aria-pressed", String(t.dataset.thema === thema)); });
    var shown = 0;
    cards.forEach(function (c) {
      var hit = thema === "Alle Themen" || c.dataset.ressort === thema;
      c.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }
  tags.forEach(function (t) { t.addEventListener("click", function () { apply(t.dataset.thema); }); });
  var wanted = new URLSearchParams(location.search).get("thema");
  if (wanted && tags.some(function (t) { return t.dataset.thema === wanted; })) apply(wanted);
})();
</script>`;

  return page({
    rel,
    current: "magazin",
    title: "Magazin — Land des Vorsprungs",
    description: "Alle Beiträge: Case Studies, Marktanalysen und Leitfäden zu KI und Digital Signage in Österreich.",
    body,
    extraScript: filterScript,
  });
}

function articlePage(a, articles, team) {
  if (istKolumne(a)) return kolumnenSeite(a, articles, team);
  const rel = "../../";
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const badge = a.format ? `<span class="badge">${esc(a.format)}</span>` : "";

  const body = `
<article class="wrap section">
  <nav class="breadcrumb" aria-label="Pfad">
    <a href="${rel}magazin/index.html">Magazin</a>
    <span class="sep">/</span>
    <a href="${rel}magazin/index.html?thema=${encodeURIComponent(a.ressort)}">${esc(a.ressort)}</a>
    ${a.format ? `<span class="sep">/</span><span class="current">${esc(a.format)}</span>` : ""}
  </nav>

  <header class="article-head">
    <div class="ah-top">
      <span class="lv-kicker">${esc(a.ressort)}</span>
      ${badge}
    </div>
    <h1>${esc(a.titel)}</h1>
    <p class="lv-lead">${esc(a.standfirst)}</p>
    <div class="article-meta">
      <span>${esc(a.autor)} · ${esc(a.datumText)} · ${esc(a.lesezeit)}</span>
    </div>
  </header>

  <div style="margin-top: var(--space-8)">
    ${mediaFrame({ ratio: "16 / 7", src: bildPfad(a, rel), alt: a.foto?.alt ?? "" })}
    <p class="media-caption">${a.foto ? `Symbolbild · Foto: ${esc(a.foto.credit)}` : "Illustration · Generatives Signage-Raster im Markenfarbraum"}</p>
  </div>

  <div class="article-layout">
    <div class="article-body">
      ${a.html}
      ${a.tags.length ? `<div class="article-tags">${a.tags.map((t) => `<span class="tag" style="cursor: default">${esc(t)}</span>`).join("")}</div>` : ""}
      ${autorenKasten(a, team)}
    </div>
    <aside class="article-aside">
      <div class="aside-head"><span class="lv-kicker" style="color: var(--text-muted)">Weiterlesen</span></div>
      ${others.map((x) => `<div class="aside-item">${articleCard(x, rel, { layout: "row", standfirst: false })}</div>`).join("\n      ")}
    </aside>
  </div>
</article>

<section class="wrap section">
  ${newsletter({ light: true, title: "Mehr davon im Vorsprung-Brief", description: "Donnerstags: was hinter den Projekten steckt, die es in kein Pressefoto schaffen." })}
</section>`;

  return page({
    rel,
    current: "magazin",
    title: `${a.titel} — Land des Vorsprungs`,
    description: a.standfirst || a.titel,
    body,
    extraScript: newsletterScript,
  });
}

function podcastPage() {
  const rel = "../";
  const body = `
<section class="podcast-hero">
  <div class="wrap">
    <div class="ph-main">
      <span class="lv-kicker" style="color: var(--rot-400)">Der Podcast</span>
      <h1>Vorsprung<br>im Gespräch</h1>
      <p class="lv-lead">20 bis 30 Minuten mit CMOs, Innovation-Leadern, KI-Entwickler:innen und Digital-Signage-Expert:innen aus Österreich. Alle zwei Wochen, donnerstags.</p>
      <div class="ph-actions">
        <span class="badge badge--inverse">In Produktion</span>
        <a class="btn btn--inverse" href="${rel}netzwerk/index.html#partner">Gast werden</a>
      </div>
    </div>
    <div>
      ${mediaFrame({ ratio: "1 / 1", dark: true, src: `${rel}assets/bilder/podcast-artwork.svg` })}
    </div>
  </div>
</section>

<section class="wrap section">
  ${sectionHeading({
    kicker: "Alle Folgen",
    title: "Episoden",
    description: "Aus jeder Folge entstehen Video-Snacks für LinkedIn, YouTube Shorts und TikTok.",
  })}
  <div class="empty-state">
    <p class="lv-lead">Die ersten Folgen sind in Produktion. Sobald sie erscheinen, finden Sie hier alle Episoden — mit Gästen aus Handel, Tourismus, Industrie und Verwaltung.</p>
    ${detailList([
      ["Format", "Interview, 20 bis 30 Minuten pro Episode"],
      ["Rhythmus", "Alle zwei Wochen, donnerstags"],
      ["Gäste", "Entscheider:innen und Tech-Pioniere aus Österreich"],
      ["Distribution", "Podcast-Plattformen und Video-Snacks für LinkedIn, YouTube Shorts, TikTok"],
    ])}
    <a class="btn btn--secondary" href="${rel}netzwerk/index.html#brief">Start nicht verpassen — Vorsprung-Brief abonnieren</a>
  </div>
</section>`;

  return page({
    rel,
    current: "podcast",
    title: "Vorsprung im Gespräch — der Podcast von Land des Vorsprungs",
    description: "Der Podcast über KI und Digital Signage in Österreich: Interviews mit Entscheider:innen und Tech-Pionieren.",
    body,
  });
}

function netzwerkPage() {
  const rel = "../";
  const body = `
<section class="wrap section">
  ${sectionHeading({
    kicker: "Das Netzwerk",
    title: "Der B2B-Knotenpunkt",
    description: "Die Brücke zwischen Angebot und Nachfrage: Newsletter, Community und Formate in Wien, Linz, Salzburg, Graz und Innsbruck.",
    tag: "h1",
  })}
</section>

<section class="wrap section" id="formate">
  ${sectionHeading({ kicker: "Events & Formate", title: "Was das Netzwerk trägt" })}
  <div class="split-2" style="margin-top: var(--space-8)">
    <div>
      ${detailList([
        ["Der Vorsprung-Brief", "Wöchentliches Briefing mit News, Trends und Event-Hinweisen der Branche — donnerstags"],
        ["LinkedIn-Community", "Zentrale Anlaufstelle für täglichen Austausch und Branchen-Diskussionen"],
        ["Vorsprung-Roundtable", "Digitale Webinare und Expertentalks"],
        ["Vorsprung-Lunch", "Lunch- und Abend-Events in Wien, Linz, Salzburg, Graz und Innsbruck"],
      ])}
      <div style="margin-top: var(--space-6)">
        ${note("Termine", "Die ersten Termine werden mit dem Start der Plattform angekündigt — zuerst im Vorsprung-Brief.")}
      </div>
    </div>
    <div class="panel-sunken" id="partner">
      <span class="lv-kicker">Partner werden</span>
      <h3>Sichtbar als Experte, nicht als Werbefläche</h3>
      <p class="lv-prose">Partner-Beiträge, Podcast-Auftritte und Event-Sponsoring — für Tech-Anbieter und Agenturen, die im österreichischen Markt Autorität aufbauen wollen.</p>
      ${detailList([
        ["Partner-Beiträge", "Fachbeiträge im Magazin, klar gekennzeichnet"],
        ["Podcast-Auftritte", "Als Gast in „Vorsprung im Gespräch“"],
        ["Event-Sponsoring", "Roundtables und Vorsprung-Lunches"],
      ])}
      ${note("Kontakt", "Das Partnerprogramm startet mit der Plattform. Anfragen sind ab dem offiziellen Start möglich — Details folgen im Vorsprung-Brief.")}
    </div>
  </div>
</section>

<section class="wrap section">
  ${newsletter({ id: "brief" })}
</section>`;

  return page({
    rel,
    current: "netzwerk",
    title: "Netzwerk — Land des Vorsprungs",
    description: "Der Vorsprung-Brief, die LinkedIn-Community und Events in Wien, Linz, Salzburg, Graz und Innsbruck.",
    body,
    extraScript: newsletterScript,
  });
}

function ueberPage(team) {
  const rel = "../";
  const kolumnist = team.find((p) => p.mensch) ?? null;
  const stimmen = team.filter((p) => !p.mensch);
  const body = `
<section class="wrap section">
  ${sectionHeading({
    kicker: "Über das Medium",
    title: "Wo aus Screens intelligente Touchpoints werden",
    tag: "h1",
  })}
  <div class="article-layout" style="margin-top: var(--space-9)">
    <div class="article-body">
      <p><strong>Land des Vorsprungs</strong> ist die unabhängige österreichische Medien- und Netzwerkplattform an der Schnittstelle von Künstlicher Intelligenz und Digital Signage.</p>
      <p>Intelligente Datenverarbeitung trifft auf dynamische visuelle Touchpoints: Screens, Screens-as-a-Service, interaktive Displays. Diese Verschmelzung verändert den Wirtschaftsstandort Österreich nachhaltig — vom Handel über Tourismus und Gastronomie bis zur Industrie. Wir beleuchten diese Entwicklung als unabhängiges Medium: mit praxisnahen Case Studies, Marktanalysen und einem Netzwerk, das Anbieter und Anwender zusammenbringt.</p>
      <h2>Drei Säulen, eine Plattform</h2>
      <p>Das <strong>Magazin</strong> übersetzt komplexe Technologie in greifbaren wirtschaftlichen Nutzen. Der <strong>Podcast</strong> „Vorsprung im Gespräch“ gibt Entscheidern und Tech-Pionieren eine Bühne. Das <strong>Netzwerk</strong> verbindet Angebot und Nachfrage — über den Vorsprung-Brief, die LinkedIn-Community und Events in den Wirtschaftszentren.</p>
      <h2>Der Name</h2>
      <p>Eine selbstbewusste Anlehnung an die Bundeshymne — „Land der Berge, Land am Strome“. Tradition, verbunden mit digitaler Zukunftsfähigkeit: ein Name, der sofortige Wiedererkennung erzeugt und Haltung zeigt.</p>
    </div>
    <aside class="article-aside">
      <div class="aside-head"><span class="lv-kicker" style="color: var(--text-muted)">Grundsätze</span></div>
      ${detailList([
        ["Österreich-Fokus", "Konkrete Praxis heimischer Betriebe statt abstrakter Tech-Trends"],
        ["Das Zusammenspiel", "Nicht Hardware oder Software allein — der Punkt, an dem Screens intelligent werden"],
        ["Belegt statt behauptet", "Jede Zahl braucht eine Quelle; Unbelegtes wird als Platzhalter markiert"],
      ])}
    </aside>
  </div>
</section>

<section class="wrap section" id="redaktion">
  ${sectionHeading({
    kicker: "Die Redaktion",
    title: "Wer hier schreibt",
    description: "Eine wöchentliche Kolumne aus der Feder des Herausgebers, dazu vier Autorenstimmen für das tägliche Magazin — jede mit eigenem Stil, alle nach denselben verbindlichen Redaktionsregeln.",
  })}
  <div style="max-width: var(--container-narrow); margin-top: var(--space-7)">
    ${note(
      "Wie wir arbeiten",
      `Die Kolumne „${esc(kolumnist?.kolumne ?? "Zwischenruf")}" schreibt ${esc(kolumnist?.name ?? "der Herausgeber")} selbst. Die Textentwürfe der übrigen Autorenstimmen entstehen KI-gestützt. Kein Beitrag erscheint automatisch: Jeder Text wird vor der Veröffentlichung von der Redaktion geprüft, redigiert und freigegeben — sie trägt die redaktionelle Verantwortung für alles, was hier steht.`
    )}
  </div>
  ${
    kolumnist
      ? `<div style="margin-top: var(--space-9); padding-top: var(--space-5); border-top: var(--rule-weight-strong) solid var(--border-accent)">
    <span class="lv-kicker">${esc(kolumnist.kolumne ?? "Kolumne")} · wöchentlich</span>
    <h3 style="font-size: var(--size-31); margin-top: var(--space-3)">${esc(kolumnist.name)}</h3>
    <p style="margin-top: var(--space-4); font-family: var(--font-serif); font-size: var(--size-18); line-height: var(--leading-relaxed); color: var(--text-secondary); max-width: 640px">${esc(kolumnist.bio)}</p>
    <p style="margin-top: var(--space-4); font-family: var(--font-ui); font-size: var(--size-13); color: var(--text-muted); max-width: 640px">Haltung der Kolumne: ${esc(kolumnist.haltung ?? "")}</p>
  </div>`
      : ""
  }

  <span class="lv-kicker" style="color: var(--text-muted); display: block; margin-top: var(--space-11)">Die Stimmen des Magazins</span>
  <div class="grid-3" style="grid-template-columns: repeat(2, 1fr); margin-top: var(--space-6)">
    ${stimmen
      .map(
        (p) => `
    <div style="border-top: 1px solid var(--border-hairline); padding-top: var(--space-5)">
      <span class="lv-kicker">${esc(p.rolle)}</span>
      <h3 style="font-size: var(--size-21); margin-top: var(--space-3)">${esc(p.name)}</h3>
      <p style="margin-top: var(--space-3); font-family: var(--font-serif); font-size: var(--size-15, 15px); line-height: var(--leading-relaxed); color: var(--text-secondary)">${esc(p.bio)}</p>
      <p style="margin-top: var(--space-3); font-family: var(--font-mono); font-size: var(--size-11); letter-spacing: var(--tracking-wide); text-transform: uppercase; color: var(--text-muted)">${p.ressorts.map(esc).join(" · ")}</p>
    </div>`
      )
      .join("\n    ")}
  </div>
</section>`;

  return page({
    rel,
    current: "",
    title: "Über das Medium — Land des Vorsprungs",
    description: "Was Land des Vorsprungs ist: Magazin, Podcast und Netzwerk für KI und Digital Signage in Österreich.",
    body,
  });
}

function legalPage({ slug, title, fields }) {
  const rel = "../";
  const body = `
<section class="wrap section">
  ${sectionHeading({ kicker: "Rechtliches", title, tag: "h1" })}
  <div style="max-width: var(--container-narrow); margin-top: var(--space-9); display: flex; flex-direction: column; gap: var(--space-7)">
    ${note("Platzhalter", "Diese Seite ist noch nicht befüllt. Die folgenden Angaben sind vor der Veröffentlichung der Website zu ergänzen.")}
    ${detailList(fields)}
  </div>
</section>`;

  return page({
    rel,
    current: "",
    title: `${title} — Land des Vorsprungs`,
    description: `${title} von Land des Vorsprungs.`,
    body,
  });
}

/* ── Vorschau einzelner Beiträge (für die Redaktions-Verwaltung) ── */
export async function vorschauSeite(slug) {
  const alle = await loadArticles();
  const manifest = JSON.parse(await readFile(path.join(ROOT, "site", "fotos", "manifest.json"), "utf8"));
  const team = JSON.parse(await readFile(path.join(ROOT, "content", "redaktion.json"), "utf8"));
  fotosZuweisen(alle, manifest);
  const beitrag = alle.find((a) => a.slug === slug);
  if (!beitrag) return null;
  // Seitenspalte aus freigegebenen Beiträgen, damit die Vorschau der späteren Seite entspricht
  return articlePage(beitrag, [beitrag, ...alle.filter(istFreigegeben)], team);
}

/* ── Build ── */
async function build() {
  const started = Date.now();
  const alle = await loadArticles();
  const articles = alle.filter(istFreigegeben);
  const offen = alle.length - articles.length;

  if (!articles.length) {
    console.error("✗ Kein freigegebener Beitrag vorhanden — die Website hätte keine Inhalte.");
    console.error("  Beiträge in der Redaktions-Verwaltung freigeben: npm run admin");
    process.exit(1);
  }

  const manifest = JSON.parse(await readFile(path.join(ROOT, "site", "fotos", "manifest.json"), "utf8"));
  const team = JSON.parse(await readFile(path.join(ROOT, "content", "redaktion.json"), "utf8"));
  fotosZuweisen(articles, manifest);

  await rm(DIST, { recursive: true, force: true });
  await mkdir(path.join(DIST, "assets", "ds"), { recursive: true });

  // Design-System-Tokens als eigenständiges Stylesheet-Bundle kopieren
  await cp(path.join(ROOT, "design-system", "styles.css"), path.join(DIST, "assets", "ds", "styles.css"));
  await cp(path.join(ROOT, "design-system", "tokens"), path.join(DIST, "assets", "ds", "tokens"), { recursive: true });
  await cp(path.join(ROOT, "site", "site.css"), path.join(DIST, "assets", "site.css"));

  // Kuratierter Fotopool (Symbolbilder, Unsplash-Lizenz)
  await cp(path.join(ROOT, "site", "fotos"), path.join(DIST, "assets", "fotos"), { recursive: true });

  // Generative Bildwelt: Signage-Raster als Fallback plus Podcast-Artwork
  await mkdir(path.join(DIST, "assets", "bilder"), { recursive: true });
  for (const a of articles) {
    await writeFile(path.join(DIST, "assets", "bilder", `${a.slug}.svg`), artikelBild(a.slug, a.ressort));
  }
  await writeFile(path.join(DIST, "assets", "bilder", "podcast-artwork.svg"), podcastArtwork());

  const pages = [
    ["index.html", homePage(articles, team)],
    ["magazin/index.html", magazinPage(articles)],
    ["podcast/index.html", podcastPage()],
    ["netzwerk/index.html", netzwerkPage()],
    ["ueber/index.html", ueberPage(team)],
    [
      "impressum/index.html",
      legalPage({
        slug: "impressum",
        title: "Impressum",
        fields: [
          ["Medieninhaber und Herausgeber", "— zu ergänzen —"],
          ["Anschrift", "— zu ergänzen —"],
          ["Kontakt", "— zu ergänzen —"],
          ["Unternehmensgegenstand", "Medien- und Netzwerkplattform zu KI und Digital Signage"],
          ["Blattlinie", "Unabhängige Berichterstattung über die visuelle und digitale Transformation der österreichischen Wirtschaft"],
        ],
      }),
    ],
    [
      "datenschutz/index.html",
      legalPage({
        slug: "datenschutz",
        title: "Datenschutz",
        fields: [
          ["Verantwortlicher", "— zu ergänzen —"],
          ["Newsletter-Versand", "— Dienstleister und Rechtsgrundlage zu ergänzen, sobald der Vorsprung-Brief startet —"],
          ["Hosting", "— zu ergänzen —"],
          ["Ihre Rechte", "Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch, Beschwerde bei der Datenschutzbehörde"],
        ],
      }),
    ],
    ...articles.map((a) => [`artikel/${a.slug}/index.html`, articlePage(a, articles, team)]),
  ];

  for (const [file, html] of pages) {
    const target = path.join(DIST, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, html);
  }

  console.log(`✓ ${pages.length} Seiten, ${articles.length} freigegebene Beiträge → dist/ (${Date.now() - started} ms)`);
  for (const a of articles) console.log(`  · ${a.slug}`);
  if (offen) console.log(`\n${offen} Beitrag/Beiträge warten auf Freigabe — ansehen mit: npm run admin`);
}

// Nur ausführen, wenn direkt gestartet (nicht beim Import aus der Verwaltung).
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  build().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
