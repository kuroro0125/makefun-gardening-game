// sim/saveGame.js — localStorage 'sunpatch-save-v1': persistent records across runs (bestScore, bestCoins, seasons, plus legacy totals/achievements).
const KEY = 'sunpatch-save-v1';
export function computeBestScore(S) {
  // Mirrors ui/resultsScreen.js computeScore exactly: coinsEarned + ordersDone*120 + coins + round(planted/48*200),
  // where "planted" is the number of plots currently holding a crop.
  const st = S.stats || {};
  const planted = (S.plots || []).filter((p) => p && p.crop).length;
  return (st.coinsEarned || 0) + (st.ordersDone || 0) * 120 + (S.coins || 0) + Math.round(planted / 48 * 200);
}
export function loadRecords() {
  const fallback = { bestScore: 0, bestCoins: 0, seasons: 0, bestOrders: 0, totalHarvests: 0, achievements: {}, festivals: 0, runs: 0 };
  try {
    const raw = (typeof localStorage !== 'undefined') ? localStorage.getItem(KEY) : null;
    if (!raw) return { ...fallback };
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed, achievements: { ...(parsed.achievements || {}) } };
  } catch (e) { return { ...fallback }; }
}
export function storeRecord(S) {
  const rec = loadRecords();
  rec.bestScore = Math.max(rec.bestScore || 0, computeBestScore(S));
  rec.bestCoins = Math.max(rec.bestCoins, S.coins);
  rec.bestOrders = Math.max(rec.bestOrders, S.stats ? S.stats.ordersDone : 0);
  if (S.ended) {
    rec.runs += 1;
    rec.seasons = (rec.seasons || 0) + 1;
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
export default { loadRecords, storeRecord, clearRecords, computeBestScore };
