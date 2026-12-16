"use strict";

// Page templates, shared by build.mjs (static HTML) and nothing else at runtime.
// Reads window.SITE from content.js; run `node build.mjs` after editing either file.
//
// The home page is a hero and a grid of tiles, one per facet. Below the grid every facet is a
// section listing all its entries with their details, so the page reads in full without JavaScript.
// With JavaScript, main.js shows a facet's section in a side panel when its tile is opened.
const SITE = window.SITE;
const m = SITE.meta;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const host = (url) => (url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const UI_ICONS = {
  external: '<path d="M7 17 17 7M7 7h10v10"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  article: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9ZM14 3v6h6M8 13h8M8 17h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  open: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const icon = (name) => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI_ICONS[name]}</svg>`;
// Drawn rather than typed: the star glyph renders as an emoji on some systems.
const star = '<svg class="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9Z"/></svg>';
const socialLogo = (name) => `<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><use href="logos/social.svg#${name}"/></svg>`;
const ext = (url) => `href="${esc(url)}" target="_blank" rel="noreferrer"`;

// Logos are local files keyed by domain; anything without one falls back to a monogram.
const LOGOS = new Set([...SITE.community.orgs.map((o) => o.domain), "nokeep.ai", "humanplane.com", "deliverr.com", "moltlaunch.com", "kalshi.com", "instacart.com", "coinbase.com", "seatgeek.com",
  "pagerduty.com", "uwaterloo.ca", "viberank.app", "modelgrep.com", "bloomberg.com", "businessinsider.com", "aijourn.com", "shanghai.nyu.edu", "pymnts.com",
  ...SITE.investments.map((i) => i.domain)]);
const LOGO_ALIAS = { "rits.shanghai.nyu.edu": "shanghai.nyu.edu" };
const NAME_LOGOS = { RealmPlay: "realmplay.webp", SoulBazaar: "soulbazaar.webp", "MC-Bench": "mcbench.webp", "The Agent Times": "theagenttimes.com.svg" };

// Generated Swiss two-tone marks (Recraft V4 via Venice, prompts in docs/project-icon-prompts.py); real product brands keep their own marks.
const GENERATED_ICONS = new Set(["thimble", "bankai", "cross-market-state-fusion", "veilstream", "homunculus", "terminal", "openvenice",
  "scrim", "updownarena", "near-hydra", "blindcache", "blindchat", "nemo-ai", "tremor", "sniffchain", "clip-fun", "dreamloom", "spine",
  "inkling-2-mini-unbound-prime", "dreamputer", "lgm-1", "pulsar", "tako"]);
const SVG_ICONS = new Set(["modelgrep", "viberank", "moltlaunch", "mc-bench", "deepseek-v4-1-flash-1214-unbound", "qwen4-35b-a3b-unbound"]);
const monogram = (name) => `<span class="logo ghost" aria-hidden="true">${esc(name[0].toUpperCase())}</span>`;
const projectLogo = (name) => {
  const s = slug(name);
  if (!GENERATED_ICONS.has(s) && !SVG_ICONS.has(s)) return monogram(name);
  const file = GENERATED_ICONS.has(s) ? `${s}.webp` : `${s}.svg`;
  return `<span class="logo" aria-hidden="true"><img src="logos/projects/${file}" alt="" width="48" height="48" loading="lazy" decoding="async"></span>`;
};
const logoFor = (name, url) => {
  let d = host(url);
  d = LOGO_ALIAS[d] || d;
  // Repos in the humanplane org wear the HumanPlane mark.
  if (d === "github.com" && url.includes("/humanplane/")) d = "humanplane.com";
  const file = NAME_LOGOS[name] || (LOGOS.has(d) ? `${d}.webp` : null);
  return file ? `<span class="logo" aria-hidden="true"><img src="logos/${file}" alt="" width="96" height="96" loading="lazy" decoding="async"></span>` : monogram(name);
};

/* ---------- facts read from the data ---------- */

const totalStars = SITE.projects.reduce((sum, p) => sum + (p.stars || 0), 0);
const fmt = (n) => n.toLocaleString("en-US");
const compact = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n));
const repoPath = (url) => (url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const monthLabel = (d) => new Date(d + "-15").toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const sentences = (s) => s.split(/(?<=[.!?])\s+/);
const years = (list) => { const ys = list.flatMap((x) => String(x.period).match(/\d{4}/g) || []).map(Number); const [lo, hi] = [Math.min(...ys), Math.max(...ys)]; return lo === hi ? String(lo) : `${lo}–${hi}`; };
const plural = (n, word) => `${fmt(n)} ${word}${n === 1 ? "" : "s"}`;
const fieldProjects = (group) => SITE.projects.filter((p) => p.group === group);
const fieldStars = (group) => fieldProjects(group).reduce((sum, p) => sum + (p.stars || 0), 0);
const readingTime = (e) => `${Math.max(1, Math.ceil((e.body || "").trim().split(/\s+/).length / 230))} min read`;
// Hosted essays live at their own address so each one can be indexed and shared.
const essayPath = (e) => `/writing/${slug(e.title)}/`;
const views = (s) => parseFloat(s) * ({ K: 1e3, M: 1e6 }[String(s).slice(-1)] || 1);
const stat = (label) => m.stats.find((x) => x.label === label);

const entryById = Object.fromEntries([...SITE.ventures, ...SITE.projects, ...SITE.experience].map((e) => [e.id, e]));
const entryOf = (id) => { const e = entryById[id]; if (!e) throw new Error(`content.js names an entry that does not exist: ${id}`); return e; };

// One of an entry's own lines, by path: "kpi", "role", "description.last", "stats.0", "wins.1", "metrics.0", "highlights.2".
const lineOf = (e, path) => {
  if (path === "kpi") return e.kpi;
  if (path === "description.last") return { label: sentences(e.description).at(-1) };
  const [key, i] = path.split(".");
  const item = i === undefined ? e[key] : e[key]?.[Number(i)];
  if (item === undefined) throw new Error(`${e.id} has no "${path}"`);
  return typeof item === "string" ? { label: item } : item;
};
const lineHtml = (f) => f.value ? `<b>${esc(f.value)}</b> ${esc(f.label)}` : esc(f.label);

// A `result` may only reuse words the entry already says, so a tile can shorten a claim but never add one.
const words = (s) => s.toLowerCase().match(/[a-z0-9.]+/g).map((w) => w.replace(/\.$/, ""));
const checkResult = (e) => {
  const said = new Set(words([e.summary, ...(e.wins || []).map((w) => w.label || w)].join(" ")));
  const extra = words(e.result).filter((w) => !said.has(w) && !said.has(w + "s") && !said.has(w.replace(/s$/, "")));
  if (extra.length) throw new Error(`${e.id} result uses words its entry does not: ${extra.join(", ")}`);
  return e.result;
};
// The line a project shows on a tile: its result, else its featured lead when that is short, else its first win.
const featuredOf = (id) => SITE.featured.find((f) => f.id === id);
const tileLine = (p) => {
  if (p.result) return { label: checkResult(p) };
  const lead = featuredOf(p.id)?.lead;
  if (lead && /^(stats|wins)\./.test(lead)) return lineOf(p, lead);
  return p.wins?.length ? lineOf(p, "wins.0") : { label: sentences(p.summary)[0] };
};

/* ---------- entry rows: a button that opens the entry's details in place ---------- */

const sourceList = (items) => items?.length ? `<ul class="sources">${items.map((item) => typeof item === "string"
  ? `<li><span class="src-label">${esc(item)}</span></li>`
  : `<li><a class="src-label" ${ext(item.url)}>${esc(item.label).replaceAll("★", star)}${icon("external")}</a><span class="src-from">${esc(item.source)}</span></li>`).join("")}</ul>` : "";
const figure = (f) => f ? `<figure class="plate"><a ${ext(`figures/${f.file}-1440.webp`)} aria-label="Open the figure at full size"><img src="figures/${f.file}-720.webp" srcset="figures/${f.file}-720.webp 720w, figures/${f.file}-1440.webp 1440w" sizes="(max-width: 700px) calc(100vw - 48px), 560px" width="${f.w}" height="${f.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(f.caption)}</figcaption></figure>` : "";
const statGrid = (stats) => stats?.length ? `<div class="d-stats">${stats.map((x) => `<p><b>${esc(x.value)}</b><span>${esc(x.label)}</span></p>`).join("")}</div>` : "";
const kpiBlock = (k) => k ? `<p class="d-kpi"><b>${esc(k.value)}</b><span>${esc(k.label)}</span></p>` : "";
const facts = (rows) => { const shown = rows.filter(Boolean); return shown.length ? `<dl class="d-facts">${shown.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""; };
const linkOut = (url, text) => url ? `<a class="d-link" ${ext(url)}>${esc(text || host(url))}${icon("external")}</a>` : "";
const links = (...items) => { const shown = items.filter(Boolean).join(""); return shown ? `<p class="d-links">${shown}</p>` : ""; };
const bullets = (list) => list?.length ? `<ul class="d-bullets">${list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
const para = (s) => `<p class="d-sum">${esc(s)}</p>`;
const projectStars = (p) => p.stars ? `<span class="stars" aria-label="${p.stars} GitHub stars">${star}${compact(p.stars)}</span>` : "";

// The heading level follows the facet: rows sit under the facet title, or under a group title inside it.
const row = (r, level) => `
    <li class="r-item" id="${r.id}">
      <h${level} class="r-h"><button type="button" class="row" aria-expanded="false" aria-controls="${r.id}-d">${r.logo}<span class="row-t"><span class="row-n">${esc(r.name)}</span><span class="row-s">${esc(r.sub)}</span></span><span class="row-m">${r.meta || ""}</span><span class="row-x">${icon("plus")}</span></button></h${level}>
      <div class="detail" id="${r.id}-d"><div class="detail-in">${r.detail}</div></div>
    </li>`;

const ventureRow = (v) => ({
  id: `v-${slug(v.name)}`, logo: logoFor(v.name, v.url), name: v.name, sub: `${v.status} · ${sentences(v.summary)[0]}`,
  meta: (v.tile || ["kpi"])[0] === "kpi" ? `<b>${esc(v.kpi.value)}</b>` : esc(v.status),
  detail: `${kpiBlock(v.kpi)}${v.detail.paragraphs.map(para).join("")}${bullets(v.detail.highlights)}${sourceList(v.metrics)}${links(linkOut(v.url))}`,
});

const projectRow = (p) => ({
  id: `p-${slug(p.name)}`, logo: projectLogo(p.name), name: p.name, sub: p.tag,
  meta: p.product ? esc(host(p.url)) : projectStars(p) || (p.date ? esc(monthLabel(p.date)) : ""),
  detail: `${figure(p.figure)}${para(p.summary)}${statGrid(p.stats)}${facts([
    p.date && ["Released", esc(monthLabel(p.date))],
    p.stars && ["GitHub", `${projectStars(p)}${p.forks ? ` · ${p.forks} forks` : ""}`],
    p.asOf && ["Figures as of", esc(p.asOf)],
  ])}${sourceList(p.wins)}${links(linkOut(p.url, repoPath(p.url)), p.repo && p.repo !== p.url && linkOut(p.repo, repoPath(p.repo)))}`,
});

const studentRow = (e) => ({
  id: `e-${slug(e.name)}`, logo: monogram(e.name), name: e.name, sub: e.description, meta: esc(e.period),
  detail: `${para(e.description)}${links(linkOut(e.url, repoPath(e.url)))}`,
});

const roleRow = (x) => ({
  id: `x-${slug(x.company)}`, logo: logoFor(x.company, x.url), name: x.company, sub: `${x.role}${x.team ? ` · ${x.team}` : ""}`, meta: esc(x.period),
  detail: `${para(x.description)}${sourceList(x.highlights)}${links(linkOut(x.url))}`,
});

const callRow = (i) => ({
  id: `i-${slug(i.name)}`, logo: logoFor(i.name, "https://" + i.domain), name: i.name, sub: `$${i.ticker} · ${i.status} · ${i.period}`, meta: `<b>${esc(i.kpi.value)}</b>`,
  detail: `${kpiBlock(i.kpi)}${para(i.summary)}${sourceList(i.links)}`,
});

const articleIcon = `<span class="logo glyph" aria-hidden="true">${icon("article")}</span>`;
const articleRow = (a) => ({
  id: `a-${slug(a.title)}`, logo: articleIcon, name: a.title, sub: `${a.topic} · ${a.date}`, meta: `<b>${esc(a.views)}</b> views`,
  detail: `${para(a.dek)}${links(linkOut(a.url, `Read on ${host(a.url)}`))}`,
});

const essayRow = (e) => ({
  id: `w-${slug(e.title)}`, logo: articleIcon, name: e.title, sub: `${e.kind} · ${e.date}`, meta: e.url ? esc(host(e.url)) : esc(readingTime(e)),
  detail: `${para(e.subtitle)}${e.desc ? `<p class="d-note">${esc(e.desc)}</p>` : ""}${links(e.url ? linkOut(e.url) : `<a class="d-link is-primary" href="${essayPath(e)}">Read the essay</a>`)}`,
});

const pressRow = (p) => ({
  id: `pr-${slug(p.source)}`, logo: logoFor(p.source, p.url), name: p.title, sub: `${p.source} · ${p.date}`, meta: "",
  detail: `${para(p.blurb)}${links(linkOut(p.url, `Read on ${host(p.url)}`))}`,
});

/* ---------- facets: the full lists, one section each ---------- */

const FIELD_NAMES = { research: "ML research", tools: "AI tools", crypto: "Crypto", experiments: "Earlier work" };
const starred = () => SITE.projects.filter((p) => p.stars).sort((a, b) => b.stars - a.stars);

// Open source is a leaderboard: each line links to the entry in its own facet, so nothing is listed twice.
const leaderboard = () => `<ol class="board">${starred().map((p) => `<li><a href="#p-${slug(p.name)}">${projectLogo(p.name)}<span class="row-t"><span class="row-n">${esc(p.name)}</span><span class="row-s">${esc(FIELD_NAMES[p.group])} · ${esc(p.tag)}</span></span><span class="row-m">${projectStars(p)}</span></a></li>`).join("")}</ol>`;

const community = () => {
  const c = SITE.community;
  const top = c.topCountries[0][1];
  return `<div class="community">
        <p class="c-h">Starred and followed by <b>${fmt(c.people)}</b> developers in <b>${c.countries}</b> countries, including people at</p>
        <p class="c-orgs">${c.orgs.map((o) => `<span>${logoFor(o.name, "https://" + o.domain)}${esc(o.name)}</span>`).join("")}</p>
        <ul class="c-where">${c.topCountries.map(([name, n]) => `<li style="--v:${(n / top).toFixed(3)}"><span>${esc(name)}</span><i aria-hidden="true"></i><b>${n}</b></li>`).join("")}</ul>
        <p class="c-makers">+${c.countries - c.topCountries.length} more countries. Also on the list: the creators of ${c.makers.slice(0, -1).map(esc).join(", ")} and ${esc(c.makers.at(-1))}.</p>
      </div>`;
};

// A group is a titled list inside a facet; `id` keeps an old anchor (#investing, #earlier-work) landing on it.
const group = ({ id, title, note, rows = [], html = "", after = "" }, solo) => `
      <div class="f-group"${id ? ` id="${id}"` : ""}>${title ? `<h3 class="f-gh">${esc(title)}${note ? `<span>${esc(note)}</span>` : ""}</h3>` : ""}
        ${rows.length ? `<ol class="rows">${rows.map((r) => row(r, solo ? 3 : 4)).join("")}</ol>` : ""}${html}${after ? `<p class="f-after">${after}</p>` : ""}
      </div>`;

// `field` names the terrain field.js draws while the facet is open (see field.js for the six terrains).
const FACETS = [
  { id: "ventures", title: "Ventures", field: "strata", facts: [plural(SITE.ventures.length, "venture"), `${stat("exits").value} exits`, `${stat("protocol volume").value} ${stat("protocol volume").label}`],
    groups: [{ rows: SITE.ventures.map(ventureRow) }] },
  { id: "experience", title: "Experience", field: "strata", facts: [plural(SITE.experience.filter((x) => !x.company.includes("University")).length, "role"), years(SITE.experience)],
    groups: [{ rows: SITE.experience.map(roleRow) }] },
  // The research list keeps the old #projects anchor.
  { id: "research", title: "ML research", field: "basin", facts: [plural(fieldProjects("research").length, "project"), `${fmt(fieldStars("research"))} stars`, `downloads as of ${entryOf(m.stats.find((x) => x.from).from).asOf}`],
    groups: [{ id: "projects", rows: fieldProjects("research").map(projectRow) }] },
  { id: "open-source", title: "Open source", field: "lattice", facts: [`${fmt(totalStars)} GitHub stars`, plural(starred().length, "starred project")],
    groups: [{ html: leaderboard() }, { title: "Who stars the work", html: community() }] },
  { id: "tools", title: "AI tools", field: "lattice", facts: [plural(fieldProjects("tools").length, "project"), `${fmt(fieldStars("tools"))} stars`],
    groups: [{ rows: fieldProjects("tools").map(projectRow), after: "Search figures from Google Search Console, all data through 11 October 2026; viberank usage from viberank.app/api/stats." }] },
  { id: "crypto", title: "Crypto", field: "ridge", facts: [plural(SITE.investments.length, "public call"), plural(fieldProjects("crypto").length, "project")],
    groups: [{ id: "investing", title: "Public calls", note: years(SITE.investments), rows: SITE.investments.map(callRow),
      after: `Prices and dates are as posted at the time. <a ${ext("https://x.com/nikshepsvn/status/2103137147117326662")}>Full track record</a>. Not financial advice.` },
    { title: "Built", note: "protocols, agents, and market tools", rows: fieldProjects("crypto").map(projectRow) }] },
  { id: "earlier", title: "Earlier work", field: "topo", facts: [plural(fieldProjects("experiments").length, "product"), plural(SITE.earlierProjects.length, "student project")],
    groups: [{ title: "Earlier products", rows: fieldProjects("experiments").map(projectRow) },
      { id: "earlier-work", title: "Student projects", note: years(SITE.earlierProjects), rows: SITE.earlierProjects.map(studentRow) }] },
  { id: "writing", title: "Writing", field: "ruled", facts: [plural(SITE.analysis.total.articles, "article"), `${SITE.analysis.total.views} views`, `${SITE.analysis.total.bookmarks} bookmarks`],
    groups: [{ title: "Most read", note: `${SITE.analysis.articles.length} of ${SITE.analysis.total.articles}`, rows: [...SITE.analysis.articles].sort((a, b) => views(b.views) - views(a.views)).map(articleRow),
      after: `<a ${ext(SITE.analysis.archive)}>All ${SITE.analysis.total.articles} articles on X</a>` },
    { title: "Essays and reports", rows: SITE.essays.map(essayRow) }] },
  { id: "press", title: "Press", field: "ruled", facts: [plural(SITE.press.length, "feature")], groups: [{ rows: SITE.press.map(pressRow) }] },
];

const facet = (f) => {
  const solo = f.groups.every((g) => !g.title);
  return `
    <section class="facet" id="${f.id}" data-field="${f.field}" aria-labelledby="${f.id}-h">
      <header class="f-head"><h2 id="${f.id}-h" tabindex="-1">${f.title}</h2><p class="f-facts">${f.facts.map((x) => `<span>${esc(x)}</span>`).join("")}</p></header>
      ${f.groups.map((g) => group(g, solo)).join("")}
    </section>`;
};

/* ---------- tiles: one facet each, its best facts, linking to the facet ---------- */

const tile = (href, cls, label, count, inner) => `
      <a class="tile ${cls}" href="#${href}">
        <span class="t-head"><h3 class="t-label">${label}</h3>${count != null ? `<span class="t-count">${count}</span>` : ""}<span class="t-go">${icon("open")}</span></span>
        ${inner}
      </a>`;
const big = (value, labelText) => `<span class="big"><b>${esc(value)}</b><small>${esc(labelText)}</small></span>`;
const named = (logo, name, line) => `<span class="res">${logo}<span class="res-t"><span class="res-n">${esc(name)}</span><span class="res-f">${line}</span></span></span>`;

// Ventures: one result card each (what it was, how it ended, its key number). The two headline numbers carry
// the logos of the ventures they come from, so the headline and the cards read as one statement.
const isExit = (v) => /^(exited|acquired)$/.test(v.status);
const isCurrent = (v) => v.status === "building";
const capitalise = (s) => s[0].toUpperCase() + s.slice(1);
const bigFrom = (s, from) => `<span class="big"><b>${esc(s.value)}</b><small>${esc(s.label)}${from.length ? `<span class="v-who">${from.map((v) => logoFor(v.name, v.url)).join("")}</span>` : ""}</small></span>`;
const ventureKey = (f) => f.value ? `<b>${esc(f.value)}</b><small>${esc(f.label)}</small>` : `<b class="is-text">${esc(f.label)}</b>`;
const ventureCard = (v) => {
  const [key, ...more] = (v.tile || ["kpi"]).map((p) => lineOf(v, p));
  return `<span class="v-cell${isExit(v) ? " is-exit" : ""}${isCurrent(v) ? " is-current" : ""}"><span class="v-top">${logoFor(v.name, v.url)}<span class="v-name">${esc(v.name)}</span><span class="v-badge">${esc(capitalise(v.status))}</span></span><span class="v-sum">${esc(sentences(v.summary)[0])}</span><span class="v-key">${ventureKey(key)}</span>${more.map((f) => `<span class="v-line">${lineHtml(f)}</span>`).join("")}</span>`;
};
const venturesTile = () => {
  const exits = SITE.ventures.filter(isExit);
  const volume = stat("protocol volume");
  // The logos appear only while the data agrees with the headline: as many exited ventures as the stat counts.
  const exitLogos = String(exits.length) === stat("exits").value ? exits : [];
  return tile("ventures", "t-ventures", "Ventures", SITE.ventures.length, `
        <span class="bigs">${bigFrom(stat("exits"), exitLogos)}${bigFrom(volume, SITE.ventures.filter((v) => v.kpi?.value === volume.value))}</span>
        <span class="v-grid">${SITE.ventures.map(ventureCard).join("")}</span>`);
};

// The hero number taken `from` a project gets that project's tile: its stats, its featured proofs, its figure.
// A phone shows the entry's first two results as text instead, since the chart's own lettering is too small there.
const modelTile = () => {
  const p = entryOf(m.stats.find((x) => x.from).from);
  const f = p.figure;
  const proofs = (featuredOf(p.id)?.proofs || []).map((i) => lineOf(p, `wins.${i}`));
  return tile(`p-${slug(p.name)}`, "t-model", esc(p.name), null, `
        <span class="bigs">${big(p.stats[0].value, p.stats[0].label)}</span>
        <span class="m-sub"><span>${esc(p.asOf)}</span>${p.stats.slice(1, 3).map((x) => `<span><b>${esc(x.value)}</b> ${esc(x.label)}</span>`).join("")}</span>
        <span class="m-proofs">${proofs.map((w) => `<span>${esc(w.label)}</span>`).join("")}</span>
        <span class="m-results">${(p.wins || []).slice(0, 2).map((w) => `<span>${esc(w.label)}</span>`).join("")}</span>
        ${f ? `<span class="m-fig"><img src="figures/${f.file}-720.webp" srcset="figures/${f.file}-320.webp 320w, figures/${f.file}-720.webp 720w" sizes="(max-width: 700px) calc(100vw - 64px), 480px" alt="" width="${f.w}" height="${f.h}" decoding="async"></span>` : ""}`);
};

// Research: the featured research works, then the list in order, each with one result; the rest as names.
const RESEARCH_LINES = 5;
const researchTile = () => {
  const list = fieldProjects("research").filter((p) => p.id !== m.stats.find((x) => x.from).from);
  const featured = list.filter((p) => featuredOf(p.id));
  const shown = [...featured, ...list.filter((p) => !featuredOf(p.id))].slice(0, RESEARCH_LINES);
  const rest = fieldProjects("research").filter((p) => !shown.includes(p));
  return tile("research", "t-research", "ML research", fieldProjects("research").length, `
        <span class="results">${shown.map((p) => named(projectLogo(p.name), p.name, lineHtml(tileLine(p)))).join("")}</span>
        <span class="chips">${rest.map((p) => `<span>${projectLogo(p.name)}${esc(p.name)}</span>`).join("")}</span>`);
};

// Open source: every project's stars, the featured tools' headline, then the most-starred repos from any field.
const openSourceTile = () => {
  const top = starred().slice(0, 4);
  const max = top[0].stars;
  const tools = fieldProjects("tools").filter((p) => featuredOf(p.id));
  return tile("open-source", "t-open", "Open source", starred().length, `
        <span class="bigs">${big(fmt(totalStars), `GitHub stars across ${SITE.projects.length} projects`)}</span>
        <span class="results">${tools.map((p) => named(projectLogo(p.name), p.name, lineHtml(tileLine(p)))).join("")}</span>
        <span class="bars">${top.map((p) => `<span class="bar" style="--v:${(p.stars / max).toFixed(3)}">${projectLogo(p.name)}<span class="bar-name">${esc(p.name)}<small>${esc(FIELD_NAMES[p.group])}</small></span><i aria-hidden="true"></i><span class="stars">${star}${compact(p.stars)}</span></span>`).join("")}</span>`);
};

const cryptoTile = () => {
  const lead = SITE.investments[0];
  return tile("crypto", "t-crypto", "Crypto · public calls", SITE.investments.length + fieldProjects("crypto").length, `
        <span class="bigs">${big(lead.kpi.value, `${lead.name} · ${lead.kpi.label}`)}</span>
        <span class="results">${fieldProjects("crypto").slice(0, 2).map((p) => named(projectLogo(p.name), p.name, lineHtml(tileLine(p)))).join("")}</span>
        <span class="calls">${SITE.investments.map((i) => `<span class="call">${logoFor(i.name, "https://" + i.domain)}<span>$${esc(i.ticker)}</span><b>${esc(i.kpi.value)}</b></span>`).join("")}</span>`);
};

const writingTile = () => {
  const top = [...SITE.analysis.articles].sort((a, b) => views(b.views) - views(a.views)).slice(0, 3);
  return tile("writing", "t-writing", "Writing", SITE.analysis.articles.length + SITE.essays.length, `
        <span class="bigs">${big(stat("article views").value, stat("article views").label)}${big(String(SITE.analysis.total.articles), "articles")}</span>
        <span class="reads">${top.map((a) => `<span><span class="r-t">${esc(a.title)}</span><span class="r-v"><b>${esc(a.views)}</b> views</span></span>`).join("")}</span>`);
};

const experienceTile = () => tile("experience", "t-experience", "Experience", SITE.experience.length, `
        <span class="logo-row">${SITE.experience.map((x) => logoFor(x.company, x.url)).join("")}</span>
        <span class="results">${SITE.experience.filter((x) => x.tile).map((x) => named("", x.company, x.tile.map((p) => esc(lineOf(x, p).label)).join(" · "))).join("")}</span>`);

const earlierTile = () => {
  const products = fieldProjects("experiments");
  return tile("earlier", "t-earlier", "Earlier work", products.length + SITE.earlierProjects.length, `
        <span class="logo-row">${products.map((p) => projectLogo(p.name)).join("")}${SITE.earlierProjects.map((e) => monogram(e.name)).join("")}</span>
        <span class="results">${products.filter((p) => p.wins?.length).slice(0, 3).map((p) => named("", p.name, lineHtml(tileLine(p)))).join("")}</span>
        <span class="t-note">${SITE.earlierProjects.map((e) => esc(e.name)).join(" · ")} · ${years(SITE.earlierProjects)}</span>`);
};

// Contact is not a facet: the ways in, beside what is happening now.
const email = SITE.links.find((l) => l.href.startsWith("mailto:"));
// Email leads because it is the main action. On a phone this is a full tile: a heading, the email as a
// button, then one equal row per link; on wider screens the heading is hidden and it stays a strip.
const contactLink = (l) => l === email
  ? `<a class="l-main" href="${esc(l.href)}">${icon("mail")}<span>${esc(l.handle)}</span><i class="l-go">${icon("open")}</i></a>`
  : `<a ${ext(l.href)}>${socialLogo(l.icon)}<span>${esc(l.handle)}</span><i class="l-go">${icon("external")}</i></a>`;
const contactStrip = () => `
      <div class="tile t-contact" id="contact">
        <span class="t-head"><h3 class="t-label">Contact</h3><span class="t-where">${esc(m.location)}</span></span>
        <p class="now"><span class="dot" aria-hidden="true"></span><span>${esc(m.now.label)} · ${esc(m.now.note)}<span class="now-where"> · ${esc(m.location)}</span></span></p>
        <p class="links">${[email, ...SITE.links.filter((l) => l !== email)].map(contactLink).join("")}</p>
      </div>`;

/* ---------- the page ---------- */

const [firstName, ...restName] = m.name.split(" ");
const hero = () => `
    <section class="hero" id="about" aria-labelledby="about-h">
      <h1 class="name" id="about-h"><span>${esc(firstName)}</span> <span>${esc(restName.join(" "))}</span></h1>
      <p class="status"><span class="dot" aria-hidden="true"></span><span>Building ${m.now.url ? `<a ${ext(m.now.url)}>${esc(m.now.label)}</a>, ${esc(m.now.note)}` : "a consumer product, <b>in stealth</b>"}</span></p>
      <p class="intro">${m.intro}</p>
      <p class="featured-in"><span class="f-label">Featured in</span>${SITE.press.map((p) => `<a href="#pr-${slug(p.source)}">${logoFor(p.source, p.url)}${esc(p.source)}</a>`).join("")}</p>
    </section>`;

// Everything build.mjs injects into index.html: the page, and the facet links at the top of the panel.
const renderPage = () => ({
  main: `${hero()}
    <section class="bento" id="selected" aria-labelledby="selected-h">
      <h2 class="sr-only" id="selected-h">Overview</h2>${[venturesTile(), modelTile(), researchTile(), openSourceTile(), cryptoTile(), writingTile(), experienceTile(), earlierTile(), contactStrip()].join("")}
    </section>
    <div class="facets" id="facets">${FACETS.map(facet).join("")}
    </div>
    <footer class="foot"><span>© ${new Date().getFullYear()} ${esc(m.name)}</span><a href="#about">Back to top</a></footer>`,
  sheetNav: FACETS.map((f) => `<a href="#${f.id}" data-facet="${f.id}">${f.title}</a>`).join(""),
});
