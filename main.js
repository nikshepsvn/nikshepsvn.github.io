"use strict";

// Behaviour only: the page itself is pre-rendered by build.mjs from content.js + render.js.
const $ = (id) => document.getElementById(id);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)");

// Essays used to open in an overlay at #essay/<slug>; send old links to their pages.
const legacyEssay = location.hash.match(/^#essay\/([a-z0-9-]+)$/);
if (legacyEssay) location.replace(`/writing/${legacyEssay[1]}/`);

const clocks = $$("[data-clock]");
const tick = () => {
  const time = new Date().toLocaleTimeString("en-CA", { hour: "numeric", minute: "2-digit", timeZone: "America/Toronto" }) + " in Toronto";
  clocks.forEach((el) => (el.textContent = time));
};
tick(); setInterval(tick, 30000);

// Wayfinding: follow the reading position. The same state drives the contents sheet,
// the rail and the terrain field.js draws behind the page.
const sections = $$("main > section");
const navLinks = $$("[data-nav]");
const bar = $("bar");
const toc = $("toc");
const railInk = $("rail-ink");
let activeChapter = "";
let navFrame = 0;
// Section offsets are measured only when layout changes, so scrolling reads nothing but scrollY.
let layout = { tops: [], maxScroll: 0 };
const measure = () => {
  layout = {
    tops: sections.map((section) => section.offsetTop),
    maxScroll: root.scrollHeight - window.innerHeight,
  };
};
const moveInk = () => {
  const link = $$("#rail-nav [aria-current]")[0];
  if (!link || !link.offsetParent) return;
  railInk.style.setProperty("--y", `${link.offsetTop + link.offsetHeight / 2}px`);
  railInk.style.setProperty("--o", 1);
  if (!railInk.classList.contains("is-ready")) requestAnimationFrame(() => requestAnimationFrame(() => railInk.classList.add("is-ready")));
};
const updateNav = () => {
  navFrame = 0;
  const y = window.scrollY;
  bar.classList.toggle("is-scrolled", y > 120);
  bar.style.setProperty("--p", layout.maxScroll > 0 ? Math.min(1, y / layout.maxScroll).toFixed(4) : 0);
  const threshold = y + window.innerHeight * .38;
  let index = 0;
  layout.tops.forEach((top, i) => { if (top <= threshold) index = i; });
  if (y >= layout.maxScroll - 2) index = sections.length - 1;
  const current = sections[index];
  if (activeChapter === current.id) return;
  activeChapter = current.id;
  root.dataset.at = current.id;
  root.dataset.field = current.dataset.field;
  $("toc-now").textContent = index ? current.dataset.label : "Contents";
  navLinks.forEach((a) => (a.dataset.nav === current.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  moveInk();
};
const queueNav = () => { if (!navFrame) navFrame = requestAnimationFrame(updateNav); };
// Re-measure on anything that moves sections: resizes, webfonts, folds and panels opening.
const relayout = () => { measure(); activeChapter = ""; queueNav(); };
window.addEventListener("scroll", queueNav, { passive: true });
window.addEventListener("resize", relayout);
if ("ResizeObserver" in window) new ResizeObserver(relayout).observe($("main"));
measure();
updateNav();
document.fonts?.ready.then(relayout);

// The contents sheet closes once it has done its job.
const closeToc = () => { toc.open = false; };
toc.addEventListener("toggle", () => bar.classList.toggle("is-open", toc.open));
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && toc.open) { closeToc(); toc.querySelector("summary").focus(); } });
document.addEventListener("pointerdown", (ev) => { if (toc.open && !toc.contains(ev.target)) closeToc(); });

// Parts of a chapter rise in once; anything already on screen stays put.
const rising = $$("[data-rise]");
if ("IntersectionObserver" in window && !still.matches) {
  const io = new IntersectionObserver((entries) => {
    // Parts that arrive together follow each other a beat apart.
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty("--i", Math.min(i, 6));
      e.target.classList.remove("is-pending");
      io.unobserve(e.target);
      setTimeout(() => e.target.style.removeProperty("--i"), 1400);
    });
  }, { rootMargin: "0px 0px -7% 0px" });
  rising.forEach((el) => {
    if (el.hidden || el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("is-pending"); io.observe(el); }
  });
}

// Each field folds its older projects behind its own "Show more"; the button names the list it controls.
const reveal = (button) => {
  if (!button) return;
  const list = $(button.getAttribute("aria-controls"));
  const firstHidden = list.querySelector("li[data-fold] a, li[data-fold] button");
  const moveFocus = document.activeElement === button;
  $$("[data-fold]", list).forEach((el) => (el.hidden = false));
  button.setAttribute("aria-expanded", "true");
  button.hidden = true;
  if (moveFocus) firstHidden?.focus({ preventScroll: true });
};
const buttonFor = (el) => document.querySelector(`[data-more][aria-controls="${el.closest(".entries")?.id}"]`);

// An entry's panel opens in place. `hidden` keeps it out of the tab order while closed;
// it is removed a frame before the row animates open, and restored when the close finishes.
const setPanel = (entry, open) => {
  const button = entry.querySelector("[data-toggle]");
  const wrap = $(button?.getAttribute("aria-controls"));
  if (!wrap || entry.classList.contains("is-open") === open) return;
  button.setAttribute("aria-expanded", String(open));
  button.querySelector("[data-toggle-label]").textContent = open ? "Close" : "Details";
  clearTimeout(wrap.closing);
  if (open) {
    wrap.hidden = false;
    void wrap.offsetHeight;
    entry.classList.add("is-open");
  } else {
    entry.classList.remove("is-open");
    wrap.closing = setTimeout(() => { wrap.hidden = true; }, still.matches ? 0 : 520);
  }
};

// Pills and headline numbers scroll to their entry and flash it; a folded entry's field is revealed first.
const jumpTo = (id) => {
  const el = $(id);
  if (!el) return;
  if (el.closest("[hidden]")) reveal(buttonFor(el));
  el.classList.remove("is-pending");
  const wide = el.matches("section, .body, .group");
  el.scrollIntoView({ block: wide ? "start" : "center" });
  if (!el.matches("a, button")) el.tabIndex = -1;
  el.focus({ preventScroll: true });
  if (!wide) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
};

// A link from elsewhere to an entry that sits in a folded list opens the list and lands on it.
const openHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  if (id && $(id)?.closest("[data-fold][hidden]")) jumpTo(id);
};
openHash();
addEventListener("hashchange", openHash);

document.addEventListener("click", (ev) => {
  const more = ev.target.closest("[data-more]");
  if (more) { reveal(more); return; }
  const jump = ev.target.closest("[data-jump]");
  if (jump) { ev.preventDefault(); jumpTo(jump.dataset.jump); return; }
  if (ev.target.closest("#nav a")) { closeToc(); return; }
  const entry = ev.target.closest(".entry");
  if (!entry || !entry.querySelector("[data-toggle]")) return;
  // The toggle is the control; the rest of the row is a larger target for it, unless the click
  // was on a link, inside the open panel, or the end of a text selection.
  const onToggle = ev.target.closest("[data-toggle]");
  if (!onToggle && (ev.target.closest("a, .panel-wrap") || String(getSelection()))) return;
  setPanel(entry, !entry.classList.contains("is-open"));
});

let copyTimer;
$("copy-email")?.addEventListener("click", async () => {
  clearTimeout(copyTimer);
  try {
    await navigator.clipboard.writeText($("email-address").textContent);
    $("copy-state").textContent = "copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("email-address"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $("copy-state").textContent = "select to copy";
  }
  copyTimer = setTimeout(() => ($("copy-state").textContent = "copy"), 3000);
});
