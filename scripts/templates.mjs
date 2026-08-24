// Seiten-Templates — Struktur und Maße folgen design-system/ui_kits/plattform/*.jsx.
import { esc } from "./markdown.mjs";

export const RESSORTS = ["Retail & Handel", "Tourismus & Gastronomie", "Smart City & Industrie", "KI-Strategie", "Digital Signage", "In eigener Sache"];

const CLAIM = "Das Medium & Netzwerk für die visuelle und digitale Zukunft der österreichischen Wirtschaft.";

const wordmark = (rel, dark = false) => `
  <a class="wordmark${dark ? " wordmark--dark" : ""}" href="${rel}index.html">
    <span class="flag" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="wm-text">Land des<br>Vorsprungs</span>
  </a>`;

const header = (rel, current) => {
  const nav = [
    ["start", "Start", "index.html"],
    ["magazin", "Magazin", "magazin/index.html"],
    ["podcast", "Podcast", "podcast/index.html"],
    ["netzwerk", "Netzwerk", "netzwerk/index.html"],
  ];
  return `
<header class="site-header">
  <div class="wrap">
    ${wordmark(rel)}
    <nav class="site-nav" aria-label="Hauptnavigation">
      ${nav.map(([id, label, href]) => `<a href="${rel}${href}"${current === id ? ' aria-current="page"' : ""}>${label}</a>`).join("\n      ")}
    </nav>
    <a class="btn btn--primary btn--sm header-cta" href="${rel}netzwerk/index.html#brief">Newsletter</a>
  </div>
</header>`;
};

const footer = (rel) => `
<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div class="brand-col">
        ${wordmark(rel, true)}
        <p>${CLAIM}</p>
      </div>
      <div class="link-col">
        <span class="col-title">Magazin</span>
        <a href="${rel}magazin/index.html">Alle Beiträge</a>
        <a href="${rel}magazin/index.html?thema=Retail%20%26%20Handel">Retail &amp; Handel</a>
        <a href="${rel}magazin/index.html?thema=Tourismus%20%26%20Gastronomie">Tourismus</a>
        <a href="${rel}magazin/index.html?thema=Smart%20City%20%26%20Industrie">Smart City</a>
      </div>
      <div class="link-col">
        <span class="col-title">Podcast</span>
        <a href="${rel}podcast/index.html">Vorsprung im Gespräch</a>
        <a href="${rel}netzwerk/index.html#partner">Gast werden</a>
      </div>
      <div class="link-col">
        <span class="col-title">Netzwerk</span>
        <a href="${rel}netzwerk/index.html#brief">Der Vorsprung-Brief</a>
        <a href="${rel}netzwerk/index.html#formate">Events &amp; Formate</a>
        <a href="${rel}netzwerk/index.html#partner">Partner werden</a>
      </div>
      <div class="link-col">
        <span class="col-title">Medium</span>
        <a href="${rel}ueber/index.html">Über das Medium</a>
        <a href="${rel}impressum/index.html">Impressum</a>
        <a href="${rel}datenschutz/index.html">Datenschutz</a>
      </div>
    </div>
    <div class="bottom">
      <span>© 2026 Land des Vorsprungs · Wien</span>
      <span>Unabhängig · Österreich</span>
    </div>
  </div>
</footer>`;

export function page({ rel, current, title, description, body, extraScript = "" }) {
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="stylesheet" href="${rel}assets/ds/styles.css">
<link rel="stylesheet" href="${rel}assets/site.css">
</head>
<body>
${header(rel, current)}
<main>
${body}
</main>
${footer(rel)}
${extraScript}
</body>
</html>
`;
}

/* ── Bausteine ── */

export const mediaFrame = ({ ratio = "3 / 2", label = "Bildfläche", dark = false, src = "", alt = "" }) =>
  `<div class="media-frame${dark ? " media-frame--dark" : ""}" style="aspect-ratio: ${ratio}">${
    src ? `<img src="${src}" alt="${esc(alt)}" loading="lazy">` : `<span>${esc(label)}</span>`
  }</div>`;

export const sectionHeading = ({ kicker, title, description = "", action = "", dark = false, tag = "h2" }) => `
<div class="section-heading${dark ? " section-heading--dark" : ""}">
  <div class="rule"></div>
  <div class="sh-row">
    <div class="sh-main">
      <span class="lv-kicker">${esc(kicker)}</span>
      <${tag}>${esc(title)}</${tag}>
      ${description ? `<p class="sh-desc">${esc(description)}</p>` : ""}
    </div>
    ${action}
  </div>
</div>`;

const metaLine = (a) => `
    <div class="ac-meta">
      <span>${esc(a.autor)}</span><span class="dot">·</span><span>${esc(a.datumText)}</span><span class="dot">·</span><span>${esc(a.lesezeit)}</span>
    </div>`;

export function articleCard(a, rel, { layout = "stack", standfirst = true } = {}) {
  const cls = layout === "feature" ? " article-card--feature" : layout === "row" ? " article-card--row" : "";
  const ratio = layout === "feature" ? "16 / 9" : layout === "row" ? "4 / 3" : "3 / 2";
  const badge = a.status === "entwurf" ? `<span class="badge badge--warning">KI-Entwurf</span>` : a.format ? `<span class="badge">${esc(a.format)}</span>` : "";
  return `
<a class="article-card${cls}" href="${rel}artikel/${a.slug}/index.html" data-ressort="${esc(a.ressort)}">
  ${mediaFrame({ ratio, src: a.foto ? `${rel}assets/fotos/${a.foto.datei}` : `${rel}assets/bilder/${a.slug}.svg`, alt: a.foto?.alt ?? "" })}
  <div class="ac-body">
    <div class="ac-top">
      <span class="lv-kicker">${esc(a.ressort)}</span>
      ${badge}
    </div>
    <h3>${esc(a.titel)}</h3>
    ${standfirst && a.standfirst ? `<p class="ac-standfirst">${esc(a.standfirst)}</p>` : ""}
    ${metaLine(a)}
  </div>
</a>`;
}

export const newsletter = ({ id = "", light = false, title = "Wöchentlich: KI & Digital Signage in Österreich", description = "Ein Briefing, sieben Minuten Lesezeit, jeden Donnerstag. Kostenlos, jederzeit kündbar." }) => `
<section class="newsletter${light ? " newsletter--light" : ""}"${id ? ` id="${id}"` : ""}>
  <span class="lv-kicker kicker">Der Vorsprung-Brief</span>
  <h2>${esc(title)}</h2>
  <p>${esc(description)}</p>
  <form class="nl-form" novalidate>
    <input type="email" required placeholder="ihre@firma.at" aria-label="E-Mail-Adresse">
    <button class="btn ${light ? "btn--primary" : "btn--inverse"}" type="submit">Abonnieren</button>
  </form>
  <p class="nl-status" hidden>Der Versand startet in Kürze — die Anmeldung ist in dieser Vorschau-Version noch nicht aktiv.</p>
</section>`;

export const newsletterScript = `
<script>
document.querySelectorAll(".nl-form").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.hidden = true;
    var status = form.parentElement.querySelector(".nl-status");
    if (status) status.hidden = false;
  });
});
</script>`;

export const detailList = (items) => `
<ul class="detail-list">
  ${items.map(([dt, dd]) => `<li><span class="dt">${esc(dt)}</span><span class="dd">${esc(dd)}</span></li>`).join("\n  ")}
</ul>`;

export const note = (title, text) => `
<div class="note">
  <span class="note-title">${esc(title)}</span>
  <p>${esc(text)}</p>
</div>`;
