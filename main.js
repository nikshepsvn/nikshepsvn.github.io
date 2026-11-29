"use strict";

// Behaviour only: the page is pre-rendered by build.mjs from content.js + render.js.
// Every facet is a section of the page. Opening a tile (or any link to a facet or an entry)
// moves that section into the side panel, a modal dialog, and opens the entry if one was named.
const $ = (id) => document.getElementById(id);
const root = document.documentElement;

// Essays used to open in an overlay at #essay/<slug>; send old links to their pages.
const legacyEssay = location.hash.match(/^#essay\/([a-z0-9-]+)$/);
if (legacyEssay) location.replace(`/writing/${legacyEssay[1]}/`);

const sheet = $("sheet");
const sheetBody = $("sheet-body");
let openFacet = null;
let home = null; // marks where the open facet sits in the page, to put it back
let opener = null;

// An entry row opens its details in place.
const setRow = (item, open) => {
  item.classList.toggle("is-open", open);
  item.querySelector(".row").setAttribute("aria-expanded", String(open));
};

const showFacet = (facet) => {
  if (openFacet === facet) return;
  putBack();
  home = document.createComment("facet");
  facet.before(home);
  sheetBody.replaceChildren(facet);
  openFacet = facet;
  sheet.setAttribute("aria-labelledby", `${facet.id}-h`);
  root.dataset.field = facet.dataset.field;
  sheet.querySelectorAll("[data-facet]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.facet === facet.id));
  sheetBody.scrollTop = 0;
};

const putBack = () => {
  if (!openFacet) return;
  home.replaceWith(openFacet);
  openFacet = null;
};

// Older addresses: #s-<name> pointed at a Selected work card, which is now the entry itself.
// Ventures first: "Moltlaunch" is both a venture (the featured one) and a crypto project.
const resolve = (id) => {
  const el = $(id);
  if (el || !id.startsWith("s-")) return el;
  return $(`v-${id.slice(2)}`) || $(`p-${id.slice(2)}`);
};

// Opens whatever an id names: a facet, a group inside one, or an entry (opened), and returns true.
// Anything outside the facets (#about, #selected, #contact) is left to the browser's own jump.
const route = (id, { focus = true } = {}) => {
  const el = id && resolve(id);
  const facet = el?.closest(".facet");
  if (!facet) {
    if (el && sheet.open) sheet.close();
    return false;
  }
  showFacet(facet);
  if (!sheet.open) sheet.showModal();
  const item = el.closest(".r-item");
  if (item) setRow(item, true);
  if (el !== facet) el.scrollIntoView({ block: "start" });
  const target = item ? item.querySelector(".row") : facet.querySelector("h2");
  if (focus) target.focus({ preventScroll: el !== facet });
  history.replaceState(null, "", `#${el.id}`);
  return true;
};

sheet.addEventListener("close", () => {
  putBack();
  delete root.dataset.field;
  history.replaceState(null, "", location.pathname + location.search);
  if (opener?.isConnected) opener.focus({ preventScroll: true });
  opener = null;
});
$("sheet-close").addEventListener("click", () => sheet.close());
// A click on the backdrop (the dialog box itself, outside its content) closes the panel.
sheet.addEventListener("click", (ev) => { if (ev.target === sheet) sheet.close(); });

document.addEventListener("click", (ev) => {
  const toggle = ev.target.closest(".row");
  if (toggle) { const item = toggle.closest(".r-item"); setRow(item, !item.classList.contains("is-open")); return; }
  const link = ev.target.closest('a[href^="#"]');
  if (!link) return;
  const id = decodeURIComponent(link.getAttribute("href").slice(1));
  if (!sheet.contains(link)) opener = link;
  if (route(id)) ev.preventDefault();
});

addEventListener("hashchange", () => route(decodeURIComponent(location.hash.slice(1))));
// On load the panel opens at once; once the page has loaded (when the browser has finished its own
// jump to the address's target) focus is set again, so it lands in the panel and not on the page.
if (location.hash && !legacyEssay) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (route(id, { focus: false })) addEventListener("load", () => setTimeout(() => route(id), 50), { once: true });
}
