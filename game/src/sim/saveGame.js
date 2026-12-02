// sim/saveGame.js — localStorage 'sunpatch-save-v1': persistent records across runs (best coins/orders, totals, achievements, festivals).
const KEY = 'sunpatch-save-v1';
export function loadRecords() {
  const fallback = { bestCoins: 0, bestOrders: 0, totalHarvests: 0, achievements: {}, festivals: 0, runs: 0 };
  try {
    const raw = (typeof localStorage !== 'undefined') ? localStorage.getItem(KEY) : null;
    if (!raw) return { ...fallback };
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed, achievements: { ...(parsed.achievements || {}) } };
  } catch (e) { return { ...fallback }; }
}
export function storeRecord(S) {
  const rec = loadRecords();
  rec.bestCoins = Math.max(rec.bestCoins, S.coins + (S.stats ? S.stats.coinsEarned : 0) * 0);
  rec.bestCoins = Math.max(rec.bestCoins, S.coins);
  rec.bestOrders = Math.max(rec.bestOrders, S.stats ? S.stats.ordersDone : 0);
  rec.totalHarvests += 0; // totals are added once per finished run below
  if (S.ended) {
    rec.runs += 1;
    rec.totalHarvests += S.stats ? S.stats.harvested : 0;
    rec.festivals += 1;
  }
  if (S.achievements) for (const id of Object.keys(S.achievements)) if (S.achievements[id]) rec.achievements[id] = true;
  try { if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) { /* storage unavailable */ }
  return rec;
}
export function clearRecords() {
  try { if (typeof localStorage !== 'undefined') localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
}
export default { loadRecords, storeRecord, clearRecords };
