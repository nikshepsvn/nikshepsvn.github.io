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
};
const icon = (name) => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${UI_ICONS[name]}</svg>`;
const socialLogo = (name) => `<svg class="social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><use href="logos/social.svg#${name}"/></svg>`;

// Logos are local files keyed by domain; anything without one falls back to a colored monogram.
const LOGOS = new Set([...SITE.community.orgs.map((o) => o.domain), "humanplane.com", "deliverr.com", "moltlaunch.com", "kalshi.com", "instacart.com", "coinbase.com", "seatgeek.com",
  "pagerduty.com", "uwaterloo.ca", "viberank.app", "modelgrep.com", "bloomberg.com", "businessinsider.com", "aijourn.com", "shanghai.nyu.edu", "pymnts.com",
  ...SITE.investments.map((i) => i.domain)]);
const LOGO_ALIAS = { "rits.shanghai.nyu.edu": "shanghai.nyu.edu" };
const NAME_LOGOS = { RealmPlay: "realmplay.webp", SoulBazaar: "soulbazaar.webp", "MC-Bench": "mcbench.webp", "The Agent Times": "theagenttimes.com.svg" };

// Project SVGs use isolated image documents, so repeated prose/list icons never
// share gradient IDs. Company and venture marks keep their original artwork.
// Generated Swiss two-tone marks (Recraft V4 via Venice, prompts in docs/project-icon-prompts.py); real product brands keep their vector marks.
const GENERATED_ICONS = new Set(["thimble", "bankai", "cross-market-state-fusion", "veilstream", "homunculus", "terminal", "openvenice",
  "scrim", "updownarena", "near-hydra", "blindcache", "blindchat", "nemo-ai", "tremor", "sniffchain", "clip-fun", "dreamloom", "spine"]);
const SVG_ICONS = new Set(["modelgrep", "viberank", "moltlaunch", "mc-bench"]);
// Projects without artwork yet wear the same monogram tile as logo-less ventures.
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
  const sizeVar = size ? `--s:${size};` : "";
  const file = NAME_LOGOS[name] || (LOGOS.has(d) ? `${d}.webp` : null);
  if (file) return `<span class="logo" style="${sizeVar}"><img src="logos/${file}" alt="" width="96" height="96" loading="lazy" decoding="async"></span>`;
  return `<span class="logo ghost" style="${sizeVar}" aria-hidden="true">${esc(name[0].toUpperCase())}</span>`;
};

// Pills are links to the matching entry further down the page.
const pill = (target, name, url) =>
  `<a class="pill" href="#${target}" data-jump="${target}">${logoFor(name, url)}${esc(name)}</a>`;
const ventureById = Object.fromEntries(SITE.ventures.map((v) => [v.name, v]));
const expByCo = Object.fromEntries(SITE.experience.map((x) => [x.company, x]));
const pressBySource = Object.fromEntries(SITE.press.map((p) => [p.source, p]));
const vp = (n) => pill("v-" + slug(n), n, ventureById[n].url);
const xp = (n, label) => pill("x-" + slug(n), label || n, expByCo[n].url);
const pp = (n) => `<a class="pill" href="#p-${slug(n)}" data-jump="p-${slug(n)}">${projectLogo(n)}${esc(n)}</a>`;
const prp = (n, label) => pill("pr-" + slug(n), label || n, pressBySource[n].url);
const investByName = Object.fromEntries(SITE.investments.map((i) => [i.name, i]));
const ip = (n) => pill("i-" + slug(n), n, "https://" + investByName[n].domain);
// Hosted essays live at their own address so each one can be indexed and shared.
const essayPath = (e) => `/writing/${slug(e.title)}/`;
const ep = (title) => `<a class="pill" href="${essayPath(SITE.essays.find((e) => e.title === title))}">${icon("article")}${esc(title)}</a>`;
// Keep commas and full stops attached to inline mentions when a line wraps.
const prose = (paras, lead = false) => `<div class="prose${lead ? " lead" : ""}">${paras.map((p) => {
  const text = p.replace(/<a class="pill"[\s\S]*?<\/a>[,.!?;:]?/g, (mention) => /[,.!?;:]$/.test(mention) ? `<span class="mention">${mention}</span>` : mention);
  return lead ? `<h1>${text}</h1>` : `<p>${text}</p>`;
}).join("")}</div>`;

const totalStars = SITE.projects.reduce((sum, p) => sum + (p.stars || 0), 0);
const now = m.now.url ? `<a href="${esc(m.now.url)}" target="_blank" rel="noreferrer">${esc(m.now.label)}</a>` : `<b>${esc(m.now.label)}</b>`;

// Source links are siblings of the main entry link, never nested inside it.
const MAX_HIGHLIGHTS = 3;
const highlights = (items, kind, max = MAX_HIGHLIGHTS) => items?.length ? `<div class="highlights ${kind}-highlights">${items.slice(0, max).map((item) => {
  if (typeof item === "string") return `<span class="highlight">${esc(item)}</span>`;
  return `<a class="highlight" href="${esc(item.url)}" target="_blank" rel="noreferrer" title="Source: ${esc(item.source)}" aria-label="${esc(item.label)} — source: ${esc(item.source)}">${esc(item.label)}${icon("external")}</a>`;
}).join("")}</div>` : "";

const ventureItem = (v) => `
  <li class="entry"><${v.url ? "a" : "div"} class="item" id="v-${slug(v.name)}"${v.url ? ` href="${esc(v.url)}" target="_blank" rel="noreferrer"` : ""}>
    ${logoFor(v.name, v.url)}
    <span class="item-t">${esc(v.name)} <span>· ${esc(v.status)}</span></span>
    <span class="item-k">${v.kpi ? `${esc(v.kpi.value)}<small>${esc(v.kpi.label)}</small>` : ""}</span>
    <span class="item-d">${esc(v.summary)}</span>
  </${v.url ? "a" : "div"}>
  ${highlights(v.metrics, "entry")}</li>`;

// Calls are not links themselves: each one carries the dated posts that back it.
const investItem = (i) => `
  <li class="entry"><div class="item" id="i-${slug(i.name)}">
    ${logoFor(i.name, "https://" + i.domain)}
    <span class="item-t">${esc(i.name)} <span>· $${esc(i.ticker)} · ${esc(i.status)}</span><span class="item-role">${esc(i.period)}</span></span>
    <span class="item-k">${esc(i.kpi.value)}<small>${esc(i.kpi.label)}</small></span>
    <span class="item-d">${esc(i.summary)}</span>
  </div>${highlights(i.links, "entry", Infinity)}</li>`;

const analysisItem = (a) => `
  <li><a class="item item-essay" href="${esc(a.url)}" target="_blank" rel="noreferrer">
    <span class="essay-publication">${esc(a.topic)}</span>
    <span class="item-h">${esc(a.title)} ${icon("external")}</span><span class="item-m"><b>${esc(a.views)}</b> views<span class="item-reading">${esc(a.date)}</span></span>
    <span class="item-d">${esc(a.dek)}</span>
  </a></li>`;

const expRow = (x) => `
  <li><a class="row" id="x-${slug(x.company)}" href="${esc(x.url)}" target="_blank" rel="noreferrer">
    ${logoFor(x.company, x.url)}
    <span class="row-t">${esc(x.company)}<span>${esc(x.role)}${x.team ? ` · ${esc(x.team)}` : ""}</span></span>
    <span class="row-m">${esc(x.period)}</span>
    <span class="row-d">${esc(x.description)}</span>
  </a></li>`;

const expItem = (x) => `
  <li class="entry"><a class="item" id="x-${slug(x.company)}" href="${esc(x.url)}" target="_blank" rel="noreferrer">
    ${logoFor(x.company, x.url)}
    <span class="item-t">${esc(x.company)}<span class="item-role">${esc(x.role)}${x.team ? ` · ${esc(x.team)}` : ""}</span></span>
    <span class="item-m">${esc(x.period)}</span>
    <span class="item-d">${esc(x.description)}</span>
  </a>${highlights(x.highlights, "entry")}</li>`;

// Native disclosures keep the archive accessible without adding a second project grid.
const archive = (id, label, note, intro, items) => `
  <details class="archive" id="${id}">
    <summary><span class="archive-heading">${esc(label)}<span>${esc(note)}</span></span>${icon("chevron")}</summary>
    <div class="archive-body">
      ${intro ? `<p class="archive-intro">${esc(intro)}</p>` : ""}
      <ul class="archive-list">${items.map((item) => `
        <li><a class="archive-item" href="${esc(item.url)}" target="_blank" rel="noreferrer">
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

const projItem = (p, folded) => {
  const tag = p.url ? "a" : "div";
  const attrs = p.url ? ` href="${esc(p.url)}" target="_blank" rel="noreferrer"` : "";
  const fresh = p.date && isNew(p.date);
  const feature = Boolean(p.stats);
  // Products link to their site; everything with a repo shows stars and forks.
  const meta = !p.product && p.stars != null
    ? `<b aria-label="${p.stars} GitHub stars"><span aria-hidden="true">★</span> ${compact(p.stars)}</b>${p.forks ? `<span>${p.forks} forks</span>` : ""}`
    : (p.url ? `<span class="project-domain">${esc(host(p.url))}${icon("external")}</span>` : "");
  const fold = folded && !fresh;
  return `<li class="project${fresh ? " is-new" : ""}"${fold ? " data-fold hidden" : ""}><${tag} class="proj${feature ? " feature" : ""}" id="p-${slug(p.name)}"${attrs}>
    ${projectLogo(p.name)}
    <span class="proj-name"><span>${esc(p.name)}</span>${fresh ? `<span class="new-chip">New · ${monthLabel(p.date)}</span>` : ""}<small>${esc(p.tag)}</small></span>
    <span class="proj-meta">${meta}</span>
    <span class="proj-sum">${esc(p.summary)}</span>
    ${p.stats ? `<span class="stats">${p.stats.map((x) => `<span class="stat"><b>${esc(x.value)}</b><span>${esc(x.label)}</span></span>`).join("")}</span>` : ""}
  </${tag}>${highlights(p.wins, "project")}</li>`;
};

// Starred-and-followed-by band: headline numbers, company badges, then where people are.
const communityBand = () => {
  const c = SITE.community;
  const fmt = (n) => n.toLocaleString("en-US");
  return `<div class="community">
    <p class="community-h">Starred and followed by <b>${fmt(c.people)}</b> developers in <b>${c.countries}</b> countries, including people at</p>
    <div class="orgs">${c.orgs.map((o) => `<span class="org">${logoFor(o.name, "https://" + o.domain)}${esc(o.name)}</span>`).join("")}</div>
    <div class="where">${c.topCountries.map(([name, n]) => `<span><b>${n}</b> ${esc(name)}</span>`).join("")}<span class="more-c">+${c.countries - c.topCountries.length} more countries</span></div>
    <p class="makers">Also on the list: the creators of ${c.makers.slice(0, -1).map(esc).join(", ")} and ${esc(c.makers.at(-1))}.</p>
  </div>`;
};

// One field's project list, plus its own "Show more" when older entries fold.
// Fresh releases never fold, so the button counts only what is actually hidden.
const projectGroup = (id, { label, blurb } = {}) => {
  const items = fieldProjects(id);
  const shown = SHOWN[id] ?? Infinity;
  const folded = items.filter((p, i) => i >= shown && !(p.date && isNew(p.date))).length;
  const head = label ? `<div class="group-h"><h3>${label}</h3>${blurb ? `<span>${blurb}</span>` : ""}</div>` : "";
  return `<div class="projects"><div class="group" data-group="${id}">${head}
    <ol class="plist" id="${id}-list">${items.map((p, i) => projItem(p, i >= shown)).join("")}</ol></div></div>
    ${folded ? `<button type="button" class="more" data-more aria-expanded="false" aria-controls="${id}-list">Show ${folded} more projects</button>` : ""}`;
};

const readingTime = (e) => `${Math.max(1, Math.ceil((e.body || "").trim().split(/\s+/).length / 230))} min read`;
const essayItem = (e) => e.url ? `
  <li><a class="item item-essay" href="${esc(e.url)}" target="_blank" rel="noreferrer">
    ${e.publication ? `<span class="essay-publication">${esc(e.publication)}</span>` : ""}
    <span class="item-h">${esc(e.title)} ${icon("external")}</span><span class="item-m">${esc(e.date)}<span class="item-reading">${esc(e.kind)}</span></span>
    <span class="item-d">${esc(e.subtitle)}</span>
  </a></li>` : `
  <li><a class="item item-essay" href="${essayPath(e)}">
    <span class="item-h">${esc(e.title)}</span><span class="item-m">${esc(e.date)}<span class="item-reading">${readingTime(e)}</span></span>
    <span class="item-d">${esc(e.subtitle)}</span>
  </a></li>`;

const pressItem = (p) => `
  <li><a class="item item-press" id="pr-${slug(p.source)}" href="${esc(p.url)}" target="_blank" rel="noreferrer">
    <span class="press-source">${logoFor(p.source, p.url)}<span>${esc(p.source)}</span></span>
    <span class="item-m">${esc(p.date)}${icon("external")}</span>
    <span class="item-h">${esc(p.title)}</span>
  </a></li>`;

const email = SITE.links.find((l) => l.href.startsWith("mailto:"));
const contactItem = (l) => `<a href="${esc(l.href)}" target="_blank" rel="noreferrer">${socialLogo(l.icon)}<span class="contact-text"><span class="contact-label">${esc(l.label)}</span><span class="contact-handle">${esc(l.handle)}</span></span>${icon("external")}</a>`;

const heroStats = m.stats.map((x) => `<li><b>${x.value === "stars" ? totalStars.toLocaleString("en-US") : esc(x.value)}</b><span>${esc(x.label)}</span></li>`).join("");
const featuredRoles = SITE.experience.filter((x) => x.featured);
const otherRoles = SITE.experience.filter((x) => !x.featured);
const topReads = SITE.analysis.articles.filter((a) => a.featured).slice(0, 3);
// Sidebar facts are derived from content.js, so they can't drift from the sections they summarize.
const plural = (n, word) => `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`;
const years = (list) => { const ys = list.flatMap((x) => x.period.match(/\d{4}/g) || []).map(Number); const [lo, hi] = [Math.min(...ys), Math.max(...ys)]; return lo === hi ? String(lo) : `${lo}–${hi}`; };
const exits = m.stats.find((x) => x.label === "exits")?.value;
const subgroup = (label, blurb, list) => `<div class="group"><div class="group-h"><h3>${label}</h3>${blurb ? `<span>${blurb}</span>` : ""}</div>${list}</div>`;

// Each chapter: a nav label, a side label, prose, then the items the prose refers to.
// Order: who I am, what I built and where, then projects by field (crypto holds the public calls), and writing.
const chapters = [
  { id: "about", label: "About", side: "About", hero: true, body: `
      <span class="status"><span class="status-now"><span class="dot" aria-hidden="true"></span><span>Building ${m.now.url ? `${now}, ${esc(m.now.note)}` : `a consumer product, <b>in stealth</b>`}</span></span><span class="status-time" id="clock">Toronto</span></span>
      ${prose([m.intro], true)}
      ${prose([`<em>${esc(m.philosophy)}</em> ${esc(m.aside)}`])}
      <div class="hero-links">${SITE.links.filter((l) => l !== email).map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noreferrer">${socialLogo(l.icon)}${esc(l.label)}</a>`).join("")}<a href="${esc(email.href)}">${icon("mail")}Email</a></div>
      <ul class="hero-stats">${heroStats}</ul>
      <p class="featured-in"><span class="featured-label">Featured in</span>${SITE.press.map((p) => `<a href="#pr-${slug(p.source)}" data-jump="pr-${slug(p.source)}">${logoFor(p.source, p.url)}${esc(p.source)}</a>`).join("")}</p>` },
  { id: "ventures", label: "Ventures", side: "Ventures", facts: [plural(SITE.ventures.length, "venture"), exits && `${exits} exits`], body: `
      ${prose([`I built ${vp("HumanPlane")}, a chart room for prediction markets, and ${vp("Moltlaunch")}, a work protocol for agents. I exited ${vp("RealmPlay")}, and ${vp("SoulBazaar")} was acquired before it launched.`])}
      <ul class="list">${SITE.ventures.map(ventureItem).join("")}</ul>` },
  { id: "experience", label: "Experience", side: "Experience", facts: [plural(SITE.experience.filter((x) => !/universit/i.test(x.company)).length, "role"), years(SITE.experience)], body: `
      ${prose([`I was a ${xp("Kalshi")} Builder Fellow, and before going independent spent three years as a senior engineer and tech lead at ${xp("Instacart")}. Earlier, data infrastructure internships at ${xp("Coinbase")}, ${xp("Deliverr")}, ${xp("SeatGeek")}, and ${xp("PagerDuty")}, and computer science at ${xp("University of Waterloo", "Waterloo")}.`])}
      <ul class="list">${featuredRoles.map(expItem).join("")}</ul>
      <ul class="rows">${otherRoles.map(expRow).join("")}</ul>` },
  // `alias` keeps an old section anchor working: #projects lands on the first field, #investing on the calls.
  { id: "research", alias: "projects", label: "ML research", side: "ML research", facts: [plural(fieldProjects("research").length, "project"), `${fieldStars("research").toLocaleString("en-US")} stars`], body: `
      ${prose([`${pp("Inkling-2-Mini-Unbound + Prime")} is two open-weights releases on Thinking Machines Lab's Inkling 2 Mini, with about 300K downloads across their builds. ${pp("Dreamputer")} is a pre-registered negative result, and ${pp("LGM-1")} predicts how a group splits across the answers to a question.`, `Before that, ${pp("thimble")} put structured tool calling into a 48M-parameter model, ${pp("bankai")} adapts 1-bit LLMs with tiny XOR patches, and I built the orchestrator behind ${pp("MC-Bench")}.`])}
      ${projectGroup("research")}
      <p class="source">Hugging Face downloads and rebuilds as of 29 November 2026.</p>` },
  { id: "tools", label: "AI tools", side: "AI tools", facts: [plural(fieldProjects("tools").length, "project"), `${fieldStars("tools").toLocaleString("en-US")} stars`], body: `
      ${prose([`${pp("Tako")} is a native macOS terminal for running many Claude Code and Codex agents at once. Some of the rest finds a real audience: ${pp("modelgrep")} and ${pp("viberank")} both pull steady search traffic, and ${pp("homunculus")} helped inspire the learning system in everything-claude-code.`, `Upstream, two of my fixes ship in Nous Research's <a href="https://github.com/NousResearch/hermes-agent/commit/d82a69b" target="_blank" rel="noreferrer">Hermes Agent</a>. In all: ${totalStars.toLocaleString("en-US")} GitHub stars across ${SITE.projects.length} projects.`])}
      ${communityBand()}
      ${projectGroup("tools")}
      <p class="source">Search figures from Google Search Console, all data through 11 October 2026; viberank usage from viberank.app/api/stats.</p>` },
  { id: "crypto", label: "Crypto", side: "Crypto", facts: [plural(fieldProjects("crypto").length, "project"), plural(SITE.investments.length, "public call")], body: `
      ${prose([`${pp("Pulsar")} is a research blockchain secured by useful GPU work, ${pp("cross-market-state-fusion")} trains a paper-trading agent on Binance order flow and Polymarket books, and ${pp("near-hydra")} gives agents one account across ten chains.`, `I also invest in public, and in writing. I bought ${ip("Venice")} around $2, when almost no one was talking about it, and sold near the $34 top. I called ${ip("NEAR")} at $1.30 as the settlement layer for agents, and found ${ip("Nillion")} while looking for private memory for my own agents.`])}
      ${projectGroup("crypto", { label: "Built", blurb: "protocols, agents, and market tools" })}
      <div class="group" id="investing"><div class="group-h"><h3>Public calls</h3><span>${years(SITE.investments)}</span></div>
        <ul class="list">${SITE.investments.map(investItem).join("")}</ul></div>
      <p class="source">Prices and dates are as I posted them at the time; every link goes to the original post. <a href="https://x.com/nikshepsvn/status/2103137147117326662" target="_blank" rel="noreferrer">Full track record</a>. Not financial advice.</p>` },
  { id: "earlier", label: "Earlier work", side: "Earlier work", facts: [plural(fieldProjects("experiments").length, "product"), plural(SITE.earlierProjects.length, "student project")], body: `
      ${projectGroup("experiments", { label: "Earlier products" })}
      ${archive("earlier-work", "Student projects", "2017–2020", "A few small builds from university: privacy experiments, hardware, and everyday utilities.", SITE.earlierProjects)}` },
  { id: "writing", label: "Writing", side: "Writing", facts: [plural(SITE.analysis.total.articles, "article"), `${SITE.essays.length} essays and reports`], body: `
      ${prose([`I write in public: ${SITE.analysis.total.articles} long-form pieces on X with ${SITE.analysis.total.views} views and ${SITE.analysis.total.bookmarks} bookmarks, from token deep dives to where AI is heading. For the longer arguments, start with ${ep("Control Surface")} or ${ep("Liquid Talent")}.`])}
      <div class="projects">
        ${subgroup("Most read", "research and deep dives on X", `<ul class="list list-tight">${topReads.map(analysisItem).join("")}</ul>
          <a class="more more-link" href="${esc(SITE.analysis.archive)}" target="_blank" rel="noreferrer">All ${SITE.analysis.total.articles} articles on X ${icon("external")}</a>`)}
        ${subgroup("Essays", "and reports", `<ul class="list list-tight">${SITE.essays.map(essayItem).join("")}</ul>`)}
      </div>` },
  { id: "press", label: "Press", side: "Press", facts: [plural(SITE.press.length, "feature")], body: `
      ${prose([`${prp("Bloomberg")} and ${prp("PYMNTS")} wrote about HumanPlane, ${prp("Business Insider")} about tremor, ${prp("The AI Journal")} about Moltlaunch, ${prp("NYU Shanghai RITS", "NYU Shanghai")} about the bankai paper, and ${prp("The Agent Times")} about near-hydra.`])}
      <ul class="list">${SITE.press.map(pressItem).join("")}</ul>` },
  { id: "contact", label: "Contact", side: "Contact", facts: ["Toronto", "Eastern time"], body: `
      ${prose([`The best way to reach me is a DM on <a href="https://x.com/${esc(m.handle)}" target="_blank" rel="noreferrer">X</a>, or email.`])}
      <div class="links">
        ${SITE.links.filter((l) => l !== email).map(contactItem).join("")}
        ${email ? `<button type="button" id="copy-email" aria-label="Copy email address">${icon("mail")}<span class="contact-text"><span class="contact-label">Email</span><span class="contact-handle" id="email-address">${esc(email.handle)}</span></span><span id="copy-state" role="status">copy</span></button>` : ""}
      </div>
      <p class="signoff"><span>© ${new Date().getFullYear()} ${esc(m.name)} · Toronto</span><a href="#about">Back to top ↑</a></p>` },
];

// Everything build.mjs injects into index.html.
const renderPage = () => ({
  main: chapters.map((c, i) => `
  <section class="chap${c.hero ? " hero" : ""}" id="${c.id}" aria-labelledby="${c.id}-h">
    ${c.hero ? `<h2 class="sr-only" id="${c.id}-h">${c.side}</h2>` : `<div class="side">
      <span class="side-n" aria-hidden="true">${String(i).padStart(2, "0")}</span>
      <h2 class="side-t" id="${c.id}-h">${c.side}</h2>
      <p class="side-m">${c.facts.filter(Boolean).map((f) => `<span>${esc(f)}</span>`).join("")}</p>
      <i class="side-rail" aria-hidden="true"></i>
    </div>`}
    <div class="body"${c.alias ? ` id="${c.alias}"` : ""}>${c.body}</div>
  </section>`).join(""),
  nav: chapters.filter((c) => !c.hero).map((c) => `<a href="#${c.id}" data-nav="${c.id}">${c.label}</a>`).join("") + `<i class="nav-ink" id="nav-ink" aria-hidden="true"></i>`,
});
