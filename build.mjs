// Pre-renders the site so crawlers, link previews and AI search see real HTML.
// Run `node build.mjs` after editing content.js or render.js; CI runs it too.
//   index.html          <main> (hero, tiles, every facet in full) and the panel's facet links, from render.js
//   writing/<slug>/     one page per hosted essay
//   sitemap.xml         home plus every essay page

import fs from "node:fs/promises";
import vm from "node:vm";

const ORIGIN = "https://nikshepsvn.com";

// content.js and render.js are browser scripts; run them in one shared global scope.
const context = vm.createContext({});
context.window = context;
for (const file of ["content.js", "render.js"]) vm.runInContext(await fs.readFile(file, "utf8"), context, { filename: file });
const { main, sheetNav } = vm.runInContext("renderPage()", context);
const { SITE, esc, slug, readingTime, essayPath } = vm.runInContext("({ SITE, esc, slug, readingTime, essayPath })", context);

const fill = (html, open, close, inner) => {
  const start = html.indexOf(open);
  const end = html.indexOf(close, start);
  if (start < 0 || end < 0) throw new Error(`index.html is missing ${open}`);
  return html.slice(0, start + open.length) + inner + html.slice(end);
};

let index = await fs.readFile("index.html", "utf8");
index = fill(index, '<main class="page" id="main" tabindex="-1" data-field-clear>', "</main>", `${main}\n      `);
index = fill(index, '<nav class="s-nav" id="sheet-nav" aria-label="Sections">', "</nav>", sheetNav);
// The page title and description are written once, in content.js.
index = index.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(SITE.meta.title)} · ${esc(SITE.meta.tagline)}</title>`);
// The head carries the description in four places.
const description = SITE.meta.description;
index = index.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g, (_, open, close) => open + esc(description) + close);
index = index.replace(/("@type":"Person"[^<]*?"description":)"(?:[^"\\]|\\.)*"/, (_, open) => open + JSON.stringify(description).replace(/</g, "\\u003c"));
await fs.writeFile("index.html", index);

// "Jul 2025" -> "2025-07", for structured data.
const isoMonth = (label) => {
  const d = new Date(`1 ${label} UTC`);
  return Number.isNaN(+d) ? undefined : d.toISOString().slice(0, 7);
};

const inline = (text) => esc(text)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g, "<em>$1</em>")
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => `<a href="${href}">${label}</a>`);

const essayFigure = (file, alt, caption, eager = false) => {
  const stem = file.replace(/^\/?figures\//, "").replace(/-(720|1440)\.webp$/, "");
  const load = eager ? 'fetchpriority="high"' : 'decoding="async"';
  return `<figure class="essay-fig"><a href="/figures/${stem}-1440.webp" target="_blank" rel="noreferrer" aria-label="Open figure at full size"><img src="/figures/${stem}-1440.webp" srcset="/figures/${stem}-720.webp 720w, /figures/${stem}-1440.webp 1440w" sizes="(max-width: 720px) calc(100vw - 32px), 760px" alt="${esc(alt)}" ${load} /></a>${caption ? `<figcaption>${inline(caption)}</figcaption>` : ""}</figure>`;
};

const essayBody = (body) => {
  const blocks = [];
  const src = body.trim();
  // Keep fenced code blocks intact even when they contain blank lines.
  const parts = src.split(/(```[\s\S]*?```)/g);
  for (const part of parts) {
    if (!part.trim()) continue;
    if (part.startsWith("```") && part.endsWith("```")) {
      const header = (part.match(/^```([^\n]*)\n/) || ["", ""])[1].trim();
      const label = header.includes(":") ? header.slice(header.indexOf(":") + 1).trim() : "";
      const code = part.replace(/^```[^\n]*\n?/, "").replace(/\n?```$/, "");
      blocks.push(label
        ? `<figure class="essay-code-wrap"><figcaption>${esc(label)}</figcaption><pre class="essay-code"><code>${esc(code)}</code></pre></figure>`
        : `<pre class="essay-code"><code>${esc(code)}</code></pre>`);
      continue;
    }
    for (const para of part.trim().split(/\n\n+/)) {
      const fig = para.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (fig) {
        const [alt, caption = ""] = fig[1].split("|").map((s) => s.trim());
        blocks.push(essayFigure(fig[2], alt, caption));
      } else if (/^>\s/.test(para)) {
        const lines = para.split("\n").map((l) => l.replace(/^>\s?/, ""));
        const last = lines.at(-1) || "";
        if (lines.length > 1 && /^—\s/.test(last)) {
          blocks.push(`<blockquote class="essay-quote"><p>${inline(lines.slice(0, -1).join(" "))}</p><cite>${inline(last.replace(/^—\s+/, ""))}</cite></blockquote>`);
        } else {
          blocks.push(`<blockquote class="essay-quote"><p>${inline(lines.join(" "))}</p></blockquote>`);
        }
      } else if (/^###\s/.test(para)) {
        blocks.push(`<h3>${inline(para.replace(/^###\s+/, ""))}</h3>`);
      } else if (/^##\s/.test(para)) {
        blocks.push(`<h2>${inline(para.replace(/^##\s+/, ""))}</h2>`);
      } else if (para.split("\n").every((l) => /^-\s/.test(l))) {
        const items = para.split("\n").map((l) => `<li>${inline(l.replace(/^-\s+/, ""))}</li>`).join("");
        blocks.push(`<ul class="essay-list">${items}</ul>`);
      } else {
        blocks.push(`<p class="txt">${inline(para)}</p>`);
      }
    }
  }
  return blocks.join("\n      ");
};

const essayPage = (e, next) => {
  const url = ORIGIN + essayPath(e);
  const title = `${e.title} — ${SITE.meta.name}`;
  const ogImage = e.ogImage ? ORIGIN + e.ogImage : SITE.meta.ogImage;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: e.title,
    description: e.subtitle,
    datePublished: isoMonth(e.date),
    url,
    image: ogImage,
    author: { "@type": "Person", name: SITE.meta.name, url: SITE.meta.url },
  };
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(e.subtitle)}" />
    <meta name="author" content="${esc(SITE.meta.name)}" />
    <meta name="theme-color" content="#f7f6f2" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#111412" media="(prefers-color-scheme: dark)" />
    <meta name="color-scheme" content="light dark" />
    <link rel="canonical" href="${url}" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(e.title)}" />
    <meta property="og:description" content="${esc(e.subtitle)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:creator" content="@${SITE.meta.handle}" />
    <meta name="twitter:title" content="${esc(e.title)}" />
    <meta name="twitter:description" content="${esc(e.subtitle)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preload" href="/fonts/newsreader-normal-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body class="essay-page">
    <header class="reader-bar"><a href="/#writing">← ${esc(SITE.meta.name)}</a><span>${esc(e.title)} · ${esc(e.date)}</span><i class="progress" id="progress" aria-hidden="true"></i></header>
    <main id="main">
    <article class="essay">
      <p class="kicker">${esc(e.kind)} · ${esc(e.date)} · ${readingTime(e)}</p>
      <h1>${esc(e.title)}</h1>
      <p class="sub">${esc(e.subtitle)}</p>
      ${e.hero ? essayFigure(e.hero.file, e.hero.alt, e.hero.caption, true) : ""}
      ${essayBody(e.body)}
      <a class="next" href="${essayPath(next)}"><span>Next essay</span><b>${esc(next.title)}</b></a>
      <p class="essay-foot">By <a href="/">${esc(SITE.meta.name)}</a>, based in Toronto. More writing on <a href="/#writing">nikshepsvn.com</a> and <a href="https://x.com/${esc(SITE.meta.handle)}">X</a>.</p>
    </article>
    </main>
    <script>
      const bar = document.getElementById("progress");
      const update = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty("--p", max > 0 ? scrollY / max : 1); };
      addEventListener("scroll", update, { passive: true }); update();
    </script>
  </body>
</html>
`;
};

// Externally published pieces (reports, papers) link out and get no page here.
const hosted = SITE.essays.filter((e) => !e.url);
await fs.rm("writing", { recursive: true, force: true });
for (const [i, e] of hosted.entries()) {
  await fs.mkdir(`writing/${slug(e.title)}`, { recursive: true });
  await fs.writeFile(`writing/${slug(e.title)}/index.html`, essayPage(e, hosted[(i + 1) % hosted.length]));
}

const REDIRECTS = {
  "selective-amnesia": "/writing/backwards-physics/",
};
for (const [from, to] of Object.entries(REDIRECTS)) {
  if (hosted.some((e) => slug(e.title) === from)) continue;
  await fs.mkdir(`writing/${from}`, { recursive: true });
  await fs.writeFile(`writing/${from}/index.html`, `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><meta http-equiv="refresh" content="0; url=${to}" /><link rel="canonical" href="${ORIGIN}${to}" /><title>Moved — ${esc(SITE.meta.name)}</title></head><body><p>Moved to <a href="${to}">${to}</a>.</p></body></html>\n`);
}

const urls = [SITE.meta.url, ...hosted.map((e) => ORIGIN + essayPath(e))];
await fs.writeFile("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`);

console.log(`Built index.html, ${hosted.length} essay pages, sitemap.xml (${urls.length} URLs)`);
