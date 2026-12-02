// sim/ordersSystem.js — genOrders / checkOrders / expireOrders built from data/orders.js ORDER_TEMPLATES (aliased as TEMPLATES per contract).
import { ORDER_TEMPLATES } from '../data/orders.js';
import { NUM } from '../data/numbers.js';
import { cropById } from './growth.js';
const TEMPLATES = ORDER_TEMPLATES;
function rewardFor(tpl) {
  if (tpl.reward != null) return tpl.reward;
  let base = 0;
  for (const [id, qty] of Object.entries(tpl.wants || {})) { const c = cropById(id); base += (c ? c.sellPrice : 8) * qty; }
  return Math.round(base * (NUM.orderRewardMult ?? 1.5)) + (tpl.bonus ?? 0);
}

export function genOrders(S, count = 2, rng = Math.random) {
  const made = [];
  const pool = (TEMPLATES || []).filter((t) => {
    const dayOk = (t.minDay ?? 1) <= S.day;
    const seasonOk = !t.season || t.season === 'all' || true;
    return dayOk && seasonOk;
  });
  const src = pool.length ? pool : (TEMPLATES || []);
  for (let n = 0; n < count && src.length; n++) {
    const tpl = src[Math.floor(rng() * src.length)];
    const wants = {};
    const entries = Object.entries(tpl.wants || {});
    if (!entries.length) continue;
    for (const [id, qty] of entries) wants[id] = qty;
    const order = { tpl: tpl.id ?? tpl.name ?? 'order', wants, reward: rewardFor(tpl), daysLeft: tpl.days ?? tpl.daysLeft ?? 3 };
    // Avoid exact duplicates of an open order.
    if (S.orders.some((o) => o.tpl === order.tpl)) continue;
    S.orders.push(order); made.push(order);
  }
  return made;
}
export function orderReady(S, order) {
  return Object.entries(order.wants).every(([id, qty]) => (S.harvestInv[id] || 0) >= qty);
}
export function checkOrders(S) { return S.orders.map((o) => orderReady(S, o)); }
export function expireOrders(S) {
  const notes = [];
  const kept = [];
  for (const o of S.orders) {
    o.daysLeft -= 1;
    if (o.daysLeft <= 0) {
      const names = Object.keys(o.wants).map((id) => { const c = cropById(id); return c ? c.name : id; }).join(', ');
      notes.push(`An order for ${names} expired.`);
    } else kept.push(o);
  }
  S.orders = kept;
  return notes;
}
export default { genOrders, checkOrders, expireOrders, orderReady };
