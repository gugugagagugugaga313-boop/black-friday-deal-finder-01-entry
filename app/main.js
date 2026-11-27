// Wires the finder together: loads the checked deals, fills the filter
// controls, re-renders the grid on every change, and opens one deal's
// detail panel from the #/deal/<id> hash route.
import { DEALS } from "./data.js";
import { applyFilters, distinctValues, summarize, discountOf } from "./filters.js";
import { renderGrid, renderSummary, detailHtml, verdictLabel } from "./render.js";

const state = { query: "", category: "All", store: "All stores", minDiscount: 0, sort: "discount" };

const grid = document.getElementById("grid");
const detail = document.getElementById("detail");
const empty = document.getElementById("empty");
const resultLine = document.getElementById("resultLine");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("discount");
const sortBox = document.getElementById("sort");
const chipsBox = document.getElementById("chips");

function fillSelect(box, values, firstLabel) {
  box.innerHTML = `<option>${firstLabel}</option>` + values.map((v) => `<option>${v}</option>`).join("");
}

function buildChips() {
  const categories = ["All", ...distinctValues(DEALS, "category")];
  chipsBox.innerHTML = categories
    .map((c) => `<button type="button" class="chip" data-category="${c}" aria-pressed="${c === state.category}">${c}</button>`)
    .join("");
  chipsBox.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      categoryBox.value = state.category;
      refresh();
    });
  });
}

function refresh() {
  const shown = applyFilters(DEALS, state);
  renderGrid(grid, shown);
  empty.hidden = shown.length > 0;
  const bestOff = shown.length ? Math.max(...shown.map(discountOf)) : 0;
  resultLine.innerHTML = shown.length
    ? `Showing <strong>${shown.length} of ${DEALS.length} deals</strong> &middot; best discount in view: <strong>-${bestOff}%</strong> &middot; sorted by ${sortBox.options[sortBox.selectedIndex].text.toLowerCase()}`
    : "";
  buildChips();
  renderSummary(document.getElementById("summary"), summarize(DEALS));
}

function openDetail(id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    detail.hidden = true;
    detail.innerHTML = "";
    return;
  }
  detail.innerHTML = detailHtml(deal);
  detail.hidden = false;
  detail.querySelector("[data-close-detail]").addEventListener("click", () => {
    location.hash = "#/";
  });
  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function route() {
  const match = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) openDetail(match[1]);
  else {
    detail.hidden = true;
    detail.innerHTML = "";
  }
}

searchBox.addEventListener("input", () => { state.query = searchBox.value; refresh(); });
categoryBox.addEventListener("change", () => { state.category = categoryBox.value; refresh(); });
storeBox.addEventListener("change", () => { state.store = storeBox.value; refresh(); });
discountBox.addEventListener("change", () => { state.minDiscount = Number(discountBox.value); refresh(); });
sortBox.addEventListener("change", () => { state.sort = sortBox.value; refresh(); });
window.addEventListener("hashchange", route);

fillSelect(categoryBox, distinctValues(DEALS, "category"), "All");
fillSelect(storeBox, distinctValues(DEALS, "store"), "All stores");

// Shareable filtered views: ?category=Audio&min=40&sort=saving&q=dyson
const params = new URLSearchParams(location.search);
if (params.get("category")) { state.category = params.get("category"); categoryBox.value = state.category; }
if (params.get("store")) { state.store = params.get("store"); storeBox.value = state.store; }
if (params.get("min")) { state.minDiscount = Number(params.get("min")) || 0; discountBox.value = String(state.minDiscount); }
if (params.get("sort")) { state.sort = params.get("sort"); sortBox.value = state.sort; }
if (params.get("q")) { state.query = params.get("q"); searchBox.value = state.query; }
refresh();
route();
