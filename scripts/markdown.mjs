// Schlanker Markdown-Parser für redaktionelle Beiträge.
// Unterstützt: ## / ### Überschriften, Absätze, **fett**, *kursiv*, [Links](url),
// - Listen, > Zitate (mit optionaler Zuschreibungszeile "— Name, Rolle").

const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function inline(text) {
  let out = esc(text);
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>');
  return out;
}

export function markdownToHtml(md) {
  const blocks = md.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const html = [];

  for (const raw of blocks) {
    const block = raw.trim();
    if (!block) continue;

    if (block.startsWith("## ")) {
      html.push(`<h2>${inline(block.slice(3).trim())}</h2>`);
      continue;
    }
    if (block.startsWith("### ")) {
      html.push(`<h3>${inline(block.slice(4).trim())}</h3>`);
      continue;
    }

    if (block.startsWith("> ")) {
      const lines = block.split("\n").map((l) => l.replace(/^>\s?/, "").trim()).filter(Boolean);
      const attrLine = lines.length > 1 && /^[—–-]\s*/.test(lines[lines.length - 1]) ? lines.pop() : null;
      const quote = lines.join(" ").replace(/^[„"]|["“]$/g, "");
      const attribution = attrLine ? esc(attrLine.replace(/^[—–-]\s*/, "")) : "";
      html.push(
        `<figure class="pullquote"><blockquote>„${inline(quote)}“</blockquote>` +
          (attribution ? `<figcaption>${attribution}</figcaption>` : "") +
          `</figure>`
      );
      continue;
    }

    if (/^[-*]\s/.test(block)) {
      const items = block
        .split("\n")
        .map((l) => l.replace(/^[-*]\s+/, "").trim())
        .filter(Boolean)
        .map((l) => `<li>${inline(l)}</li>`)
        .join("");
      html.push(`<ul>${items}</ul>`);
      continue;
    }

    html.push(`<p>${inline(block.split("\n").join(" "))}</p>`);
  }

  return html.join("\n");
}

// Frontmatter: --- eingerahmter Block mit "schlüssel: wert"-Zeilen (nur Strings).
export function parseArticleFile(source) {
  const m = source.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: source.trim() };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: source.slice(m[0].length).trim() };
}

export function readingTime(body) {
  const words = body.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} Min.`;
}

const MONATE = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

export function formatDate(iso) {
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  return `${Number(m[3])}. ${MONATE[Number(m[2]) - 1]} ${m[1]}`;
}

export { esc, inline };
