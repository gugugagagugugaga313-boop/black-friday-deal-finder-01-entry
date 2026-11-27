// Filter, search and sort state for the deal grid. Pure functions over the
// deal list, so the same rules drive the grid, the count line and the chips.
export const VERDICT_RANK = { newlow: 0, strong: 1, fair: 2, routine: 3 };

export function discountOf(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingOf(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

export function applyFilters(deals, state) {
  const query = state.query.trim().toLowerCase();
  const kept = deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All stores" && deal.store !== state.store) return false;
    if (discountOf(deal) < state.minDiscount) return false;
    if (query) {
      const hay = (deal.name + " " + deal.store + " " + deal.category + " " + deal.blurb).toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
  const sorted = [...kept];
  if (state.sort === "discount") sorted.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
  if (state.sort === "saving") sorted.sort((a, b) => savingOf(b) - savingOf(a) || discountOf(b) - discountOf(a));
  if (state.sort === "price") sorted.sort((a, b) => a.sale - b.sale);
  if (state.sort === "verdict") sorted.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a));
  return sorted;
}

export function distinctValues(deals, field) {
  return [...new Set(deals.map((deal) => deal[field]))].sort();
}

export function summarize(deals) {
  const checked = deals.length;
  const best = deals.reduce((top, deal) => (discountOf(deal) > discountOf(top) ? deal : top), deals[0]);
  const totalSaved = deals.reduce((sum, deal) => sum + savingOf(deal), 0);
  const stores = new Set(deals.map((deal) => deal.store)).size;
  return { checked, best, totalSaved, stores };
}
