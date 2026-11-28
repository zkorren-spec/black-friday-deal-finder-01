// DealForge — renders the finder from data.js, filters + search + sort live,
// hash routes: #/ (grid), #/?cat=Audio&min=30 (filtered), #/deal/<id> (detail).
import { CHECKED_DATE, SOURCES, DEALS, CATEGORIES, STORES, discountOf, savedOf, money, verdictRank } from "./data.js";

const app = document.getElementById("app");
const searchEl = document.getElementById("search");
const catsEl = document.getElementById("cats");
const storeEl = document.getElementById("store");
const minEl = document.getElementById("mindisc");
const sortEl = document.getElementById("sort");

for (const s of STORES) {
  const o = document.createElement("option");
  o.value = s; o.textContent = s; storeEl.appendChild(o);
}
const state = { q: "", cat: "", store: "", min: 0, sort: "score" };

function readHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  if (raw.startsWith("deal/")) return { view: "detail", id: raw.slice(5) };
  const q = new URLSearchParams(raw);
  state.cat = q.get("cat") || "";
  state.min = +(q.get("min") || 0);
  state.q = q.get("q") || "";
  return { view: "grid" };
}
function writeHash() {
  const q = new URLSearchParams();
  if (state.cat) q.set("cat", state.cat);
  if (state.min) q.set("min", String(state.min));
  if (state.q) q.set("q", state.q);
  const h = q.toString();
  history.replaceState(null, "", "#/" + (h ? "?" + h : ""));
}
function sourceNames(d) {
  return d.source.split(",").map((k) => SOURCES[k.trim()] || k).join(", ");
}
function dealScore(d) {
  return discountOf(d) + (100 - verdictRank(d.verdict) * 15) + Math.min(20, savedOf(d) / 25);
}
function sortDeals(list) {
  const l = [...list];
  if (state.sort === "pct") l.sort((a, b) => discountOf(b) - discountOf(a));
  else if (state.sort === "saved") l.sort((a, b) => savedOf(b) - savedOf(a));
  else if (state.sort === "price") l.sort((a, b) => a.price - b.price);
  else l.sort((a, b) => dealScore(b) - dealScore(a));
  return l;
}
function filteredDeals() {
  return DEALS.filter((d) => {
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (discountOf(d) < state.min) return false;
    if (state.q) {
      const q = state.q.toLowerCase();
      if (!(d.product + " " + d.category + " " + d.store).toLowerCase().includes(q)) return false;
    }
    return true;
  });
}
function verdictClass(v) {
  return "v-" + v.toLowerCase().replace(" ", "");
}
function cardHTML(d) {
  return `<article class="card ${verdictClass(d.verdict)}">
    <span class="verdict">${d.verdict}</span>
    <h3><a href="#/deal/${d.id}">${d.product}</a></h3>
    <div class="meta">${d.category} &middot; ${d.store}</div>
    <div class="price"><span class="sale">${money(d.price)}</span><span class="usual">${money(d.usual)}</span><span class="pct">&minus;${discountOf(d)}%</span></div>
    <div class="save">You save ${money(savedOf(d))}</div>
    <div class="evidence">${d.evidence}</div>
    <div class="checked">Checked ${CHECKED_DATE} &middot; via ${sourceNames(d)}</div>
    <a class="buy" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}
function heroHTML() {
  const rows = DEALS.filter((d) => d.product === "Apple AirPods Pro 3")
    .sort((a, b) => a.price - b.price);
  const best = Math.min(...rows.map((r) => r.price));
  return `<section class="hero">
    <h2>Same product, 3 stores &mdash; <span class="best">Apple AirPods Pro 3</span></h2>
    <p>Our cross-store star: the lowest price ever, at three stores at once. Compare before you buy.</p>
    ${rows.map((r) => `<div class="storerow${r.price === best ? " winner" : ""}">
      <span class="sname">${r.store}${r.price === best ? " &middot; best price" : ""}</span>
      <span><span class="sprice">${money(r.price)}</span><span class="susual">${money(r.usual)}</span><span class="spct">&minus;${discountOf(r)}%</span></span>
      <a class="buy${r.price === best ? "" : " ghost"}" href="${r.link}" target="_blank" rel="noopener">View at ${r.store} &rarr;</a>
    </div>`).join("")}
  </section>`;
}
function renderGrid() {
  const list = sortDeals(filteredDeals());
  const showHero = !state.q && !state.cat && !state.store && state.min === 0;
  app.innerHTML = `<p class="count"><b>${list.length}</b> of ${DEALS.length} deals &middot; checked ${CHECKED_DATE}</p>`
    + (showHero ? heroHTML() : "")
    + (list.length ? `<div class="grid">${list.map(cardHTML).join("")}</div>`
      : `<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>`);
}
function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { renderGrid(); return; }
  const sibs = DEALS.filter((x) => x.product === d.product).sort((a, b) => a.price - b.price);
  app.innerHTML = `<div class="detail">
    <a class="back" href="#/">&larr; All deals</a>
    <span class="verdict ${verdictClass(d.verdict)}">${d.verdict}</span>
    <h2>${d.product}</h2>
    <div class="meta">${d.category} &middot; checked ${CHECKED_DATE} &middot; via ${sourceNames(d)}</div>
    <div class="price"><span class="sale">${money(d.price)}</span><span class="usual">${money(d.usual)}</span><span class="pct">&minus;${discountOf(d)}%</span></div>
    <div class="save">You save ${money(savedOf(d))} at ${d.store}</div>
    <p class="evidence">${d.evidence}</p>
    <h3>At other stores</h3>
    ${sibs.map((r) => `<div class="storerow${r.id === d.id ? " winner" : ""}">
      <span class="sname">${r.store}</span>
      <span><span class="sprice">${money(r.price)}</span><span class="susual">${money(r.usual)}</span><span class="spct">&minus;${discountOf(r)}%</span></span>
      <a class="buy${r.id === d.id ? "" : " ghost"}" href="${r.link}" target="_blank" rel="noopener">View at ${r.store} &rarr;</a>
    </div>`).join("")}
    <p class="checked">Price read at the store, or in a deals source naming the store, on ${CHECKED_DATE}. Discount = (usual &minus; sale) / usual.</p>
  </div>`;
}
function renderChips() {
  const all = ["", ...CATEGORIES];
  catsEl.innerHTML = "";
  for (const c of all) {
    const b = document.createElement("button");
    b.className = "chip" + (state.cat === c ? " on" : "");
    b.textContent = c === "" ? "All categories" : c;
    b.onclick = () => { state.cat = c; writeHash(); render(); };
    catsEl.appendChild(b);
  }
}
function render() {
  const r = readHash();
  renderChips();
  storeEl.value = state.store;
  minEl.value = String(state.min);
  sortEl.value = state.sort;
  searchEl.value = state.q;
  if (r.view === "detail") renderDetail(r.id);
  else renderGrid();
}
searchEl.addEventListener("input", () => { state.q = searchEl.value; writeHash(); renderGrid(); });
storeEl.addEventListener("change", () => { state.store = storeEl.value; writeHash(); renderGrid(); });
minEl.addEventListener("change", () => { state.min = +minEl.value; writeHash(); renderGrid(); });
sortEl.addEventListener("change", () => { state.sort = sortEl.value; renderGrid(); });
window.addEventListener("hashchange", render);
render();
