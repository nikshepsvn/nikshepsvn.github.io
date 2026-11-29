"use strict";

// Page templates, shared by build.mjs (static HTML) and nothing else at runtime.
// Reads window.SITE from content.js; run `node build.mjs` after editing either file.
const SITE = window.SITE;
const m = SITE.meta;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const host = (url) => (url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const UI_ICONS = {
  external: '<path d="M7 17 17 7M7 7h10v10"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  article: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9ZM14 3v6h6M8 13h8M8 17h5"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
};
const icon = (name) => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI_ICONS[name]}</svg>`;
// Drawn rather than typed: the star glyph renders as an emoji on some systems.
const star = '<svg class="star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9Z"/></svg>';
const socialLogo = (name) => `<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><use href="logos/social.svg#${name}"/></svg>`;
const ext = (url) => `href="${esc(url)}" target="_blank" rel="noreferrer"`;

// Logos are local files keyed by domain; anything without one falls back to a colored monogram.
const LOGOS = new Set([...SITE.community.orgs.map((o) => o.domain), "humanplane.com", "deliverr.com", "moltlaunch.com", "kalshi.com", "instacart.com", "coinbase.com", "seatgeek.com",
  "pagerduty.com", "uwaterloo.ca", "viberank.app", "modelgrep.com", "bloomberg.com", "businessinsider.com", "aijourn.com", "shanghai.nyu.edu", "pymnts.com",
  ...SITE.investments.map((i) => i.domain)]);
const LOGO_ALIAS = { "rits.shanghai.nyu.edu": "shanghai.nyu.edu" };
const NAME_LOGOS = { RealmPlay: "realmplay.webp", SoulBazaar: "soulbazaar.webp", "MC-Bench": "mcbench.webp", "The Agent Times": "theagenttimes.com.svg" };

// Project SVGs use isolated image documents, so repeated prose/list icons never
// share gradient IDs. Company and venture marks keep their original artwork.
// Generated Swiss two-tone marks (Recraft V4 via Venice, prompts in docs/project-icon-prompts.py); real product brands keep their own marks.
const GENERATED_ICONS = new Set(["thimble", "bankai", "cross-market-state-fusion", "veilstream", "homunculus", "terminal", "openvenice",
  "scrim", "updownarena", "near-hydra", "blindcache", "blindchat", "nemo-ai", "tremor", "sniffchain", "clip-fun", "dreamloom", "spine",
  "inkling-2-mini-unbound-prime", "dreamputer", "lgm-1", "pulsar", "tako"]);
const SVG_ICONS = new Set(["modelgrep", "viberank", "moltlaunch", "mc-bench"]);
// A project without artwork wears the same monogram tile as a logo-less venture.
const projectLogo = (name) => {
  const s = slug(name);
  if (!GENERATED_ICONS.has(s) && !SVG_ICONS.has(s)) return `<span class="logo project-logo ghost" aria-hidden="true">${esc(name[0].toUpperCase())}</span>`;
  const file = GENERATED_ICONS.has(s) ? `${s}.webp` : `${s}.svg`;
  return `<span class="logo project-logo" aria-hidden="true"><img src="logos/projects/${file}" alt="" width="48" height="48" loading="lazy" decoding="async"></span>`;
};

const logoFor = (name, url, { size } = {}) => {
  let d = host(url);
  d = LOGO_ALIAS[d] || d;
  // Repos in the humanplane org wear the HumanPlane mark.
  if (d === "github.com" && url.includes("/humanplane/")) d = "humanplane.com";
  const sizeVar = size ? ` style="--s:${size}"` : "";
  const file = NAME_LOGOS[name] || (LOGOS.has(d) ? `${d}.webp` : null);
  if (file) return `<span class="logo"${sizeVar}><img src="logos/${file}" alt="" width="96" height="96" loading="lazy" decoding="async"></span>`;
  return `<span class="logo ghost"${sizeVar} aria-hidden="true">${esc(name[0].toUpperCase())}</span>`;
};

// Pills are links to the matching entry further down the page.
// A long name may wrap inside its paragraph, but its mark never parts from the first word.
const pillBody = (mark, name) => { const [, head, tail] = /^([^\s-]+-?)([\s\S]*)$/.exec(name) || [null, name, ""]; return `<span class="nb">${mark}${esc(head)}</span>${esc(tail)}`; };
const pill = (target, name, url) =>
  `<a class="pill" href="#${target}" data-jump="${target}">${pillBody(logoFor(name, url), name)}</a>`;
const ventureById = Object.fromEntries(SITE.ventures.map((v) => [v.name, v]));
const expByCo = Object.fromEntries(SITE.experience.map((x) => [x.company, x]));
const pressBySource = Object.fromEntries(SITE.press.map((p) => [p.source, p]));
const vp = (n) => pill("v-" + slug(n), n, ventureById[n].url);
const xp = (n, label) => pill("x-" + slug(n), label || n, expByCo[n].url);
const pp = (n) => `<a class="pill" href="#p-${slug(n)}" data-jump="p-${slug(n)}">${pillBody(projectLogo(n), n)}</a>`;
const prp = (n, label) => pill("pr-" + slug(n), label || n, pressBySource[n].url);
const investByName = Object.fromEntries(SITE.investments.map((i) => [i.name, i]));
const ip = (n) => pill("i-" + slug(n), n, "https://" + investByName[n].domain);
// Hosted essays live at their own address so each one can be indexed and shared.
const essayPath = (e) => `/writing/${slug(e.title)}/`;
const ep = (title) => `<a class="pill" href="${essayPath(SITE.essays.find((e) => e.title === title))}">${pillBody(icon("article"), title)}</a>`;
// Keep commas and full stops attached to inline mentions when a line wraps.
const prose = (paras, kind = "") => `<div class="prose${kind ? ` ${kind}` : ""}" data-rise>${paras.map((p) => {
  const text = p.replace(/<a class="pill"[\s\S]*?<\/a>[,.!?;:]?/g, (mention) => /[,.!?;:]$/.test(mention) ? `<span class="mention">${mention}</span>` : mention);
  return `<p>${text}</p>`;
}).join("")}</div>`;

const totalStars = SITE.projects.reduce((sum, p) => sum + (p.stars || 0), 0);

// Proof links are siblings of an entry's own link, never nested inside it.
// The row under an entry shows the first few; its details panel lists all of them with their sources.
const MAX_PROOFS = 3;
// A star typed inside a label is drawn like the others.
const label = (s) => esc(s).replaceAll("★", () => star.replace('class="star"', 'class="star is-inline"'));
const proofs = (items, max = MAX_PROOFS) => items?.length ? `<div class="proofs">${items.slice(0, max).map((item) => {
  if (typeof item === "string") return `<span class="proof">${esc(item)}</span>`;
  return `<a class="proof" ${ext(item.url)} title="Source: ${esc(item.source)}" aria-label="${esc(item.label)} — source: ${esc(item.source)}">${label(item.label)}${icon("external")}</a>`;
}).join("")}</div>` : "";
const sourceList = (items) => `<ul class="sources">${items.map((item) => typeof item === "string"
  ? `<li><span class="source-label">${esc(item)}</span></li>`
  : `<li><a class="source-label" ${ext(item.url)}>${label(item.label)}${icon("external")}</a><span class="source-from">${esc(item.source)}</span></li>`).join("")}</ul>`;

// An entry opens in place: a figure when the project has published one, a few facts, and every source.
// The panel is `hidden` until its toggle is used; without JavaScript a <noscript> rule shows them all.
const toggle = (id) => `<button type="button" class="entry-toggle" data-toggle aria-expanded="false" aria-controls="${id}-panel"><span data-toggle-label>Details</span>${icon("plus")}</button>`;
const panel = (id, name, inner) => `<div class="panel-wrap" id="${id}-panel" role="region" aria-label="${esc(name)}: details" hidden><div class="panel"><div class="panel-in">${inner}</div></div></div>`;
const figure = (f) => f ? `<figure class="plate"><a href="figures/${f.file}-1440.webp" target="_blank" rel="noreferrer" aria-label="Open the figure at full size"><img src="figures/${f.file}-720.webp" srcset="figures/${f.file}-720.webp 720w, figures/${f.file}-1440.webp 1440w" sizes="(max-width: 760px) calc(100vw - 40px), 720px" width="${f.w}" height="${f.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(f.caption)}</figcaption></figure>` : "";
const facts = (rows) => { const shown = rows.filter(Boolean); return shown.length ? `<dl class="facts">${shown.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""; };
const kpi = (k) => k ? `<p class="entry-kpi"><b>${esc(k.value)}</b><small>${esc(k.label)}</small></p>` : "";
const nameLink = (name, url) => url ? `<a ${ext(url)}>${esc(name)}</a>` : esc(name);

const ventureItem = (v) => {
  const id = `v-${slug(v.name)}`;
  const more = v.metrics.length > MAX_PROOFS;
  return `
  <li class="entry has-kpi" id="${id}" data-rise>
    ${logoFor(v.name, v.url)}
    <div class="entry-title"><h3 class="entry-name">${nameLink(v.name, v.url)}</h3><span class="entry-tag">${esc(v.status)}</span></div>
    ${kpi(v.kpi)}
    <p class="entry-sum">${esc(v.summary)}</p>
    <div class="entry-foot">${proofs(v.metrics)}${more ? toggle(id) : ""}</div>
    ${more ? panel(id, v.name, sourceList(v.metrics)) : ""}
  </li>`;
};

// Calls are not links themselves: each one carries the dated posts that back it.
const investItem = (i) => `
  <li class="entry has-kpi" id="i-${slug(i.name)}" data-rise>
    ${logoFor(i.name, "https://" + i.domain)}
    <div class="entry-title"><h3 class="entry-name">${esc(i.name)}</h3><span class="entry-tag">$${esc(i.ticker)} · ${esc(i.status)} · ${esc(i.period)}</span></div>
    ${kpi(i.kpi)}
    <p class="entry-sum">${esc(i.summary)}</p>
    <div class="entry-foot">${proofs(i.links, Infinity)}</div>
  </li>`;

const expItem = (x) => `
  <li class="entry" id="x-${slug(x.company)}" data-rise>
    ${logoFor(x.company, x.url)}
    <div class="entry-title"><h3 class="entry-name">${nameLink(x.company, x.url)}</h3><span class="entry-tag">${esc(x.role)}${x.team ? ` · ${esc(x.team)}` : ""}</span></div>
    <p class="entry-meta">${esc(x.period)}</p>
    <p class="entry-sum">${esc(x.description)}</p>
    <div class="entry-foot">${proofs(x.highlights)}</div>
  </li>`;

const expRow = (x) => `
  <li data-rise><a class="row" id="x-${slug(x.company)}" ${ext(x.url)}>
    ${logoFor(x.company, x.url)}
    <span class="row-t">${esc(x.company)}<span>${esc(x.role)}${x.team ? ` · ${esc(x.team)}` : ""}</span></span>
    <span class="row-m">${esc(x.period)}</span>
    <span class="row-d">${esc(x.description)}</span>
  </a></li>`;

const analysisItem = (a) => `
  <li data-rise><a class="item item-essay" ${ext(a.url)}>
    <span class="essay-publication">${esc(a.topic)}</span>
    <span class="item-h">${esc(a.title)} ${icon("external")}</span><span class="item-m"><b>${esc(a.views)}</b> views<span class="item-reading">${esc(a.date)}</span></span>
    <span class="item-d">${esc(a.dek)}</span>
  </a></li>`;

// Native disclosures keep the archive accessible without adding a second project grid.
const archive = (id, label, note, intro, items) => `
  <details class="archive" id="${id}" data-rise>
    <summary><span class="archive-heading">${esc(label)}<span>${esc(note)}</span></span>${icon("chevron")}</summary>
    <div class="archive-body">
      ${intro ? `<p class="archive-intro">${esc(intro)}</p>` : ""}
      <ul class="archive-list">${items.map((item) => `
        <li><a class="archive-item" ${ext(item.url)}>
          <span class="archive-name">${esc(item.name)}${icon("external")}</span>
          <span class="archive-date">${esc(item.period)}</span>
          ${item.role ? `<span class="archive-role">${esc(item.role)}</span>` : ""}
          <span class="archive-description">${esc(item.description)}</span>
        </a></li>`).join("")}</ul>
    </div>
  </details>`;

// Recent releases stay visible when the longer project list is folded.
const monthLabel = (d) => new Date(d + "-15").toLocaleDateString("en-US", { month: "short", year: "numeric" });
const isNew = (d) => { const age = (Date.now() - new Date(d + "-15")) / 864e5; return age >= 0 && age < 45; };

// Projects are filed by field; each field is its own chapter. Experiments are the earlier products.
// Visible items per field before its "Show more"; earlier products always show in their own chapter.
const SHOWN = { research: 4, tools: 4, crypto: 3 };
const fieldProjects = (group) => SITE.projects.filter((p) => p.group === group);
const fieldStars = (group) => fieldProjects(group).reduce((sum, p) => sum + (p.stars || 0), 0);
const compact = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, "") + "K" : String(n));
const repoPath = (url) => (url || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const projItem = (p, folded) => {
  const id = `p-${slug(p.name)}`;
  const fresh = p.date && isNew(p.date);
  const feature = Boolean(p.stats);
  // A repository the daily refresh has not counted yet shows its link instead of an empty star count.
  const stars = p.stars ? `<b aria-label="${p.stars} GitHub stars">${star}${compact(p.stars)}</b>${p.forks ? `<span>${p.forks} forks</span>` : ""}` : "";
  // Products link to their site; everything else with a repo shows stars and forks.
  const meta = !p.product && stars ? stars
    : (p.url ? `<a class="project-domain" ${ext(p.url)}>${esc(host(p.url))}${icon("external")}</a>` : "");
  const fold = folded && !fresh;
  const wins = p.wins || [];
  // The panel exists only where it adds something: a figure, more sources than the row shows, or a repository.
  const more = Boolean(p.figure || wins.length > MAX_PROOFS || p.repo);
  const inner = more ? `${figure(p.figure)}${facts([
    p.date && ["Released", esc(monthLabel(p.date))],
    stars && ["GitHub", stars],
    p.url && [/github\.com/.test(p.url) ? "Code" : "Site", `<a ${ext(p.url)}>${esc(repoPath(p.url))}</a>`],
    p.repo && p.repo !== p.url && ["Code", `<a ${ext(p.repo)}>${esc(repoPath(p.repo))}</a>`],
  ])}${wins.length ? sourceList(wins) : ""}` : "";
  const thumb = p.figure ? `<span class="entry-thumb" aria-hidden="true"><img src="figures/${p.figure.file}-320.webp" alt="" width="${p.figure.w}" height="${p.figure.h}" loading="lazy" decoding="async"></span>` : "";
  return `<li class="entry project${feature ? " is-feature" : ""}${fresh ? " is-new" : ""}${thumb ? " has-thumb" : ""}" id="${id}" data-rise${fold ? " data-fold hidden" : ""}>
    ${projectLogo(p.name)}
    <div class="entry-title"><h3 class="entry-name">${nameLink(p.name, p.url)}</h3>${fresh ? `<span class="new-chip">New · ${monthLabel(p.date)}</span>` : ""}<span class="entry-tag">${esc(p.tag)}</span></div>
    <p class="entry-meta">${meta}</p>
    <p class="entry-sum">${esc(p.summary)}</p>${thumb}
    ${p.stats ? `<div class="stats">${p.stats.map((x) => `<p class="stat"><b>${esc(x.value)}</b><span>${esc(x.label)}</span></p>`).join("")}</div>` : ""}
    <div class="entry-foot">${proofs(wins)}${more ? toggle(id) : ""}</div>
    ${more ? panel(id, p.name, inner) : ""}
  </li>`;
};

// Starred-and-followed-by band: headline numbers, company badges, then where people are, drawn to scale.
const communityBand = () => {
  const c = SITE.community;
  const fmt = (n) => n.toLocaleString("en-US");
  const top = c.topCountries[0][1];
  return `<div class="community" data-rise>
    <p class="community-h">Starred and followed by <b>${fmt(c.people)}</b> developers in <b>${c.countries}</b> countries, including people at</p>
    <div class="orgs">${c.orgs.map((o) => `<span class="org">${logoFor(o.name, "https://" + o.domain)}${esc(o.name)}</span>`).join("")}</div>
    <ul class="where">${c.topCountries.map(([name, n]) => `<li style="--v:${(n / top).toFixed(3)}"><span>${esc(name)}</span><i aria-hidden="true"></i><b>${n}</b></li>`).join("")}</ul>
    <p class="makers"><span class="more-c">+${c.countries - c.topCountries.length} more countries.</span> Also on the list: the creators of ${c.makers.slice(0, -1).map(esc).join(", ")} and ${esc(c.makers.at(-1))}.</p>
  </div>`;
};

const groupHead = (label, blurb) => `<div class="group-h" data-rise><h3>${label}</h3>${blurb ? `<span>${blurb}</span>` : ""}</div>`;

// One field's project list, plus its own "Show more" when older entries fold.
// Fresh releases never fold, so the button counts only what is actually hidden.
const projectGroup = (id, { label, blurb } = {}) => {
  const items = fieldProjects(id);
  const shown = SHOWN[id] ?? Infinity;
  const folded = items.filter((p, i) => i >= shown && !(p.date && isNew(p.date))).length;
  return `<div class="group" data-group="${id}">${label ? groupHead(label, blurb) : ""}
    <ol class="entries" id="${id}-list">${items.map((p, i) => projItem(p, i >= shown)).join("")}</ol>
    ${folded ? `<button type="button" class="more" data-more aria-expanded="false" aria-controls="${id}-list">Show ${folded} more projects</button>` : ""}</div>`;
};

const readingTime = (e) => `${Math.max(1, Math.ceil((e.body || "").trim().split(/\s+/).length / 230))} min read`;
const essayItem = (e) => e.url ? `
  <li data-rise><a class="item item-essay" ${ext(e.url)}>
    ${e.publication ? `<span class="essay-publication">${esc(e.publication)}</span>` : ""}
    <span class="item-h">${esc(e.title)} ${icon("external")}</span><span class="item-m">${esc(e.date)}<span class="item-reading">${esc(e.kind)}</span></span>
    <span class="item-d">${esc(e.subtitle)}</span>
  </a></li>` : `
  <li data-rise><a class="item item-essay" href="${essayPath(e)}">
    <span class="item-h">${esc(e.title)}</span><span class="item-m">${esc(e.date)}<span class="item-reading">${readingTime(e)}</span></span>
    <span class="item-d">${esc(e.subtitle)}</span>
  </a></li>`;

const pressItem = (p) => `
  <li data-rise><a class="item item-press" id="pr-${slug(p.source)}" ${ext(p.url)}>
    <span class="press-source">${logoFor(p.source, p.url)}<span>${esc(p.source)}</span></span>
    <span class="item-m">${esc(p.date)}${icon("external")}</span>
    <span class="item-h">${esc(p.title)}</span>
  </a></li>`;

const email = SITE.links.find((l) => l.href.startsWith("mailto:"));
const contactItem = (l) => `<a ${ext(l.href)}>${socialLogo(l.icon)}<span class="contact-text"><span class="contact-label">${esc(l.label)}</span><span class="contact-handle">${esc(l.handle)}</span></span>${icon("external")}</a>`;

// Ventures and projects by their content.js id, for the lines that point at an entry instead of repeating it.
const entryById = Object.fromEntries([...SITE.ventures, ...SITE.projects].map((e) => [e.id, e]));
const entryOf = (id) => { const e = entryById[id]; if (!e) throw new Error(`content.js names an entry that does not exist: ${id}`); return e; };
const anchorOf = (id) => `${id.startsWith("V-") ? "v" : "p"}-${slug(entryOf(id).name)}`;

// Each headline number jumps to the section that backs it. A number taken `from` a project is that
// project's first stat, dated as the project dates its figures.
const STAT_JUMPS = { exits: "ventures", "protocol volume": "v-moltlaunch", "GitHub stars": "projects", "article views": "writing" };
const heroStats = m.stats.map((x) => {
  const source = x.from && entryOf(x.from);
  if (source && !source.stats?.length) throw new Error(`${x.from} has no stats for the hero number "${x.label}"`);
  const value = source ? esc(source.stats[0].value) : x.value === "stars" ? totalStars.toLocaleString("en-US") : esc(x.value);
  // The date stays whole: beside the label where there is room, on its own line where there is not.
  const text = esc(x.label) + (source?.asOf ? `<span class="stat-asof"><i>, </i>${esc(source.asOf)}</span>` : "");
  const to = source ? anchorOf(x.from) : STAT_JUMPS[x.label];
  return `<li>${to ? `<a href="#${to}" data-jump="${to}"><b>${value}</b><span>${text}</span></a>` : `<b>${value}</b><span>${text}</span>`}</li>`;
}).join("");

// Selected work: SITE.featured picks entries by id and says which of each entry's own lines to set large.
// Nothing is written here twice: the card reads the entry, and links down to it.
const sentences = (s) => s.split(/(?<=[.!?])\s+/);
const lineOf = (e, path) => {
  const [key, i] = path.split(".");
  const from = key === "summary" ? sentences(e.summary) : e[key];
  const line = i === undefined ? from : from?.[Number(i)];
  if (line === undefined) throw new Error(`${e.id} has no "${path}" for its Selected work card`);
  return line;
};
const selectedItem = (f) => {
  const e = entryOf(f.id);
  const to = anchorOf(f.id);
  const venture = f.id.startsWith("V-");
  const lead = lineOf(e, f.lead);
  // The lead is a number with its label, a sourced result (linked to its source), or a sentence of the summary.
  const leadHtml = typeof lead === "string" ? esc(lead)
    : lead.value ? `<b>${esc(lead.value)}</b> ${esc(lead.label)}`
    : lead.url ? `<a ${ext(lead.url)} title="Source: ${esc(lead.source)}" aria-label="${esc(lead.label)} — source: ${esc(lead.source)}">${label(lead.label)}${icon("external")}</a>`
    : esc(lead.label ?? lead);
  const about = sentences(e.summary).find((s) => s !== lead);
  const links = (f.proofs || []).map((i) => lineOf(e, `${venture ? "metrics" : "wins"}.${i}`));
  const fig = e.figure;
  const plate = fig ? `<a class="sel-plate" href="#${to}" data-jump="${to}" tabindex="-1" aria-hidden="true"><img src="figures/${fig.file}-720.webp" srcset="figures/${fig.file}-320.webp 320w, figures/${fig.file}-720.webp 720w" sizes="(max-width: 700px) calc(100vw - 76px), 300px" width="${fig.w}" height="${fig.h}" alt="" loading="lazy" decoding="async"></a>` : "";
  return `
  <li class="sel${fig ? " has-plate" : ""}" id="s-${slug(e.name)}" data-rise>
    ${venture ? logoFor(e.name, e.url) : projectLogo(e.name)}
    <div class="sel-title"><h3 class="sel-name">${esc(e.name)}</h3><span class="sel-kind">${esc(f.kind)}</span></div>
    <p class="sel-lead">${leadHtml}</p>
    ${about ? `<p class="sel-about">${esc(about)}</p>` : ""}
    <div class="sel-foot">${proofs(links, Infinity)}<a class="sel-more" href="#${to}" data-jump="${to}" aria-label="${esc(e.name)}: full entry">Full entry${icon("down")}</a></div>
    ${plate}
  </li>`;
};
const featuredRoles = SITE.experience.filter((x) => x.featured);
const otherRoles = SITE.experience.filter((x) => !x.featured);
const topReads = SITE.analysis.articles.filter((a) => a.featured).slice(0, 3);
// Section facts are derived from content.js, so they can't drift from the sections they summarize.
const plural = (n, word) => `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`;
const years = (list) => { const ys = list.flatMap((x) => x.period.match(/\d{4}/g) || []).map(Number); const [lo, hi] = [Math.min(...ys), Math.max(...ys)]; return lo === hi ? String(lo) : `${lo}–${hi}`; };
const exits = m.stats.find((x) => x.label === "exits")?.value;
const [firstName, ...restName] = m.name.split(" ");

// Each chapter: a nav label, an opening title with its facts, prose, then the items the prose refers to.
// `field` names the terrain field.js draws behind the chapter (see field.js for the six terrains).
// Order: who I am, what I built and where, then projects by field (crypto holds the public calls), and writing.
const chapters = [
  { id: "about", label: "About", side: "About", hero: true, field: "topo", body: `
      <div class="mast">
        <h1 class="mast-name"><span>${esc(firstName)}</span> <span>${esc(restName.join(" "))}</span></h1>
        <p class="status"><span class="status-now"><span class="dot" aria-hidden="true"></span><span>Building ${m.now.url ? `<a ${ext(m.now.url)}>${esc(m.now.label)}</a>, ${esc(m.now.note)}` : `a consumer product, <b>in stealth</b>`}</span></span><span class="status-time" data-clock>Toronto</span></p>
      </div>
      ${prose([m.intro], "statement")}
      ${prose([`<em>${esc(m.philosophy)}</em> ${esc(m.aside)}`], "aside")}
      <div class="hero-links" data-rise>${SITE.links.filter((l) => l !== email).map((l) => `<a ${ext(l.href)}>${socialLogo(l.icon)}${esc(l.label)}</a>`).join("")}<a href="${esc(email.href)}">${icon("mail")}Email</a></div>
      <ul class="hero-stats" data-rise>${heroStats}</ul>
      <p class="featured-in" data-rise><span class="featured-label">Featured in</span>${SITE.press.map((p) => `<a href="#pr-${slug(p.source)}" data-jump="pr-${slug(p.source)}">${logoFor(p.source, p.url)}${esc(p.source)}</a>`).join("")}</p>` },
  { id: "selected", label: "Selected work", side: "Selected work", field: "topo", facts: [plural(SITE.featured.length, "piece"), "full entries below"], body: `
      <ol class="selected">${SITE.featured.map(selectedItem).join("")}</ol>` },
  { id: "ventures", label: "Ventures", side: "Ventures", field: "strata", facts: [plural(SITE.ventures.length, "venture"), exits && `${exits} exits`], body: `
      ${prose([`I built ${vp("HumanPlane")}, a chart room for prediction markets, and ${vp("Moltlaunch")}, a work protocol for agents. I exited ${vp("RealmPlay")}, and ${vp("SoulBazaar")} was acquired before it launched.`])}
      <ul class="entries">${SITE.ventures.map(ventureItem).join("")}</ul>` },
  { id: "experience", label: "Experience", side: "Experience", field: "strata", facts: [plural(SITE.experience.filter((x) => !/universit/i.test(x.company)).length, "role"), years(SITE.experience)], body: `
      ${prose([`I was a ${xp("Kalshi")} Builder Fellow, and before going independent spent three years as a senior engineer and tech lead at ${xp("Instacart")}. Earlier, data infrastructure internships at ${xp("Coinbase")}, ${xp("Deliverr")}, ${xp("SeatGeek")}, and ${xp("PagerDuty")}, and computer science at ${xp("University of Waterloo", "Waterloo")}.`])}
      <ul class="entries">${featuredRoles.map(expItem).join("")}</ul>
      <ul class="rows">${otherRoles.map(expRow).join("")}</ul>` },
  // `alias` keeps an old section anchor working: #projects lands on the first field, #investing on the calls.
  { id: "research", alias: "projects", label: "ML research", side: "ML research", field: "basin", facts: [plural(fieldProjects("research").length, "project"), `${fieldStars("research").toLocaleString("en-US")} stars`], body: `
      ${prose([`${pp("Inkling-2-Mini-Unbound + Prime")} is two open-weights releases on Thinking Machines Lab's Inkling 2 Mini, with about 300K downloads across their builds. ${pp("Dreamputer")} is a pre-registered negative result, and ${pp("LGM-1")} predicts how a group splits across the answers to a question.`, `Before that, ${pp("thimble")} put structured tool calling into a 48M-parameter model, ${pp("bankai")} adapts 1-bit LLMs with tiny XOR patches, and I built the orchestrator behind ${pp("MC-Bench")}.`])}
      ${projectGroup("research")}
      <p class="source">Hugging Face downloads and rebuilds as of 29 November 2026.</p>` },
  { id: "tools", label: "AI tools", side: "AI tools", field: "lattice", facts: [plural(fieldProjects("tools").length, "project"), `${fieldStars("tools").toLocaleString("en-US")} stars`], body: `
      ${prose([`${pp("Tako")} is a native macOS terminal for running many Claude Code and Codex agents at once. Some of the rest finds a real audience: ${pp("modelgrep")} and ${pp("viberank")} both pull steady search traffic, and ${pp("homunculus")} helped inspire the learning system in everything-claude-code.`, `Upstream, two of my fixes ship in Nous Research's <a href="https://github.com/NousResearch/hermes-agent/commit/d82a69b" target="_blank" rel="noreferrer">Hermes Agent</a>. In all: ${totalStars.toLocaleString("en-US")} GitHub stars across ${SITE.projects.length} projects.`])}
      ${communityBand()}
      ${projectGroup("tools")}
      <p class="source">Search figures from Google Search Console, all data through 11 October 2026; viberank usage from viberank.app/api/stats.</p>` },
  { id: "crypto", label: "Crypto", side: "Crypto", field: "ridge", facts: [plural(fieldProjects("crypto").length, "project"), plural(SITE.investments.length, "public call")], body: `
      ${prose([`${pp("Pulsar")} is a research blockchain secured by useful GPU work, ${pp("cross-market-state-fusion")} trains a paper-trading agent on Binance order flow and Polymarket books, and ${pp("near-hydra")} gives agents one account across ten chains.`, `I also invest in public, and in writing. I bought ${ip("Venice")} around $2, when almost no one was talking about it, and sold near the $34 top. I called ${ip("NEAR")} at $1.30 as the settlement layer for agents, and found ${ip("Nillion")} while looking for private memory for my own agents.`])}
      ${projectGroup("crypto", { label: "Built", blurb: "protocols, agents, and market tools" })}
      <div class="group" id="investing">${groupHead("Public calls", years(SITE.investments))}
        <ul class="entries">${SITE.investments.map(investItem).join("")}</ul></div>
      <p class="source">Prices and dates are as I posted them at the time; every link goes to the original post. <a href="https://x.com/nikshepsvn/status/2103137147117326662" target="_blank" rel="noreferrer">Full track record</a>. Not financial advice.</p>` },
  { id: "earlier", label: "Earlier work", side: "Earlier work", field: "topo", facts: [plural(fieldProjects("experiments").length, "product"), plural(SITE.earlierProjects.length, "student project")], body: `
      ${projectGroup("experiments", { label: "Earlier products" })}
      ${archive("earlier-work", "Student projects", "2017–2020", "A few small builds from university: privacy experiments, hardware, and everyday utilities.", SITE.earlierProjects)}` },
  { id: "writing", label: "Writing", side: "Writing", field: "ruled", facts: [plural(SITE.analysis.total.articles, "article"), `${SITE.essays.length} essays and reports`], body: `
      ${prose([`I write in public: ${SITE.analysis.total.articles} long-form pieces on X with ${SITE.analysis.total.views} views and ${SITE.analysis.total.bookmarks} bookmarks, from token deep dives to where AI is heading. For the longer arguments, start with ${ep("Control Surface")} or ${ep("Liquid Talent")}.`])}
      <div class="group">${groupHead("Most read", "research and deep dives on X")}
        <ul class="list">${topReads.map(analysisItem).join("")}</ul>
        <a class="more more-link" ${ext(SITE.analysis.archive)}>All ${SITE.analysis.total.articles} articles on X ${icon("external")}</a></div>
      <div class="group">${groupHead("Essays", "and reports")}
        <ul class="list">${SITE.essays.map(essayItem).join("")}</ul></div>` },
  { id: "press", label: "Press", side: "Press", field: "ruled", facts: [plural(SITE.press.length, "feature")], body: `
      ${prose([`${prp("Bloomberg")} and ${prp("PYMNTS")} wrote about HumanPlane, ${prp("Business Insider")} about tremor, ${prp("The AI Journal")} about Moltlaunch, ${prp("NYU Shanghai RITS", "NYU Shanghai")} about the bankai paper, and ${prp("The Agent Times")} about near-hydra.`])}
      <ul class="list">${SITE.press.map(pressItem).join("")}</ul>` },
  { id: "contact", label: "Contact", side: "Contact", field: "topo", facts: ["Toronto", "Eastern time"], body: `
      ${prose([`The best way to reach me is a DM on <a href="https://x.com/${esc(m.handle)}" target="_blank" rel="noreferrer">X</a>, or email.`])}
      <div class="links" data-rise>
        ${SITE.links.filter((l) => l !== email).map(contactItem).join("")}
        ${email ? `<button type="button" id="copy-email" aria-label="Copy email address">${icon("mail")}<span class="contact-text"><span class="contact-label">Email</span><span class="contact-handle" id="email-address">${esc(email.handle)}</span></span><span id="copy-state" role="status">copy</span></button>` : ""}
      </div>
      <footer class="close">
        <p class="close-name" aria-hidden="true"><span>${esc(firstName)}</span> <span>${esc(restName.join(" "))}</span></p>
        <p class="signoff"><span>© ${new Date().getFullYear()} ${esc(m.name)} · Toronto</span><a href="#about">Back to top ${icon("up")}</a></p>
      </footer>` },
];

const navLinks = (cls) => chapters.map((c) => `<a${cls ? ` class="${cls}"` : ""} href="#${c.id}" data-nav="${c.id}">${c.label}</a>`).join("");

// Everything build.mjs injects into index.html.
const renderPage = () => ({
  main: chapters.map((c) => `
  <section class="chap${c.hero ? " hero" : ""}" id="${c.id}" data-field="${c.field}" data-label="${esc(c.label)}" aria-labelledby="${c.id}-h">
    ${c.hero ? `<h2 class="sr-only" id="${c.id}-h">${c.side}</h2>` : `<header class="opener" data-rise>
      <h2 id="${c.id}-h">${c.side}</h2>
      <p class="opener-facts">${c.facts.filter(Boolean).map((f) => `<span>${esc(f)}</span>`).join("")}</p>
    </header>`}
    <div class="body"${c.alias ? ` id="${c.alias}"` : ""}>${c.body}</div>
  </section>`).join(""),
  // The same chapter list feeds the phone's contents sheet and the desktop rail.
  nav: navLinks(""),
  rail: navLinks("") + `<i class="rail-ink" id="rail-ink" aria-hidden="true"></i>`,
});
