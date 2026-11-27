// Renders deal cards and the single-deal detail panel from the deal list.
// Every card shows the same facts: product, store, sale and usual price,
// discount, saving, verdict with its evidence, when it was checked and
// where, plus the link to the product at that store.
import { discountOf, savingOf, money } from "./filters.js";

const VERDICT_LABEL = {
  newlow: "New low",
  strong: "Strong deal",
  fair: "Fair deal",
  routine: "Routine sale",
};

export function verdictLabel(deal) {
  return VERDICT_LABEL[deal.verdict] || "Fair deal";
}

function cardHtml(deal) {
  const off = discountOf(deal);
  return `<article class="card">
    <h3><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <p class="store-line"><b>${deal.store}</b> &middot; ${deal.category}</p>
    <p class="price-row"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off-badge">-${off}%</span></p>
    <p class="save-line">Save ${money(savingOf(deal))}</p>
    <p><span class="verdict verdict-${deal.verdict}">${verdictLabel(deal)}</span></p>
    <p class="evidence">${deal.evidence}</p>
    <p class="checked">Checked ${deal.checked} &middot; Source: ${deal.source}</p>
    <a class="go" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &nearr;</a>
  </article>`;
}

export function renderGrid(grid, deals) {
  grid.innerHTML = deals.map(cardHtml).join("");
}

export function detailHtml(deal) {
  const off = discountOf(deal);
  return `<button class="close" type="button" data-close-detail>Close &times;</button>
  <h2>${deal.name}</h2>
  <p class="store-line"><b>${deal.store}</b> &middot; ${deal.category} &middot; ${deal.blurb}</p>
  <p class="price-row"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="off-badge">-${off}%</span></p>
  <p class="save-line">Save ${money(savingOf(deal))} off the usual ${money(deal.usual)}</p>
  <p><span class="verdict verdict-${deal.verdict}">${verdictLabel(deal)}</span></p>
  <p class="evidence">${deal.evidence}</p>
  <p class="checked">Price checked ${deal.checked}. Source: ${deal.source}. ${deal.note || ""}</p>
  <a class="go" href="${deal.url}" target="_blank" rel="noopener">Buy at ${deal.store} &nearr;</a>`;
}

export function renderSummary(box, stats) {
  box.innerHTML = `<div><strong>${stats.checked}</strong><span>deals checked</span></div>
  <div><strong>${stats.stores}</strong><span>stores</span></div>
  <div><strong>-${discountOf(stats.best)}%</strong><span>best discount: ${stats.best.name}</span></div>
  <div><strong>${money(Math.round(stats.totalSaved))}</strong><span>combined savings if you bought one of each</span></div>`;
}
