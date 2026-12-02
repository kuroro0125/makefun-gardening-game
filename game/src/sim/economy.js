// sim/economy.js — buySeed, buyUpgrade, sellAll, sellOne, fulfilOrder: all coin movements live here.
import { CROPS } from '../data/crops.js';
import { UPGRADES } from '../data/upgrades.js';
import { NUM } from '../data/numbers.js';
import { cropById } from './growth.js';
import { seasonForDay, pushToast } from './state.js';
import { dayInfo } from '../data/days.js';
import { emit } from '../engine/events.js';

export function isMarketDay(S) {
  if (S.day === 5 || S.day === 12) return true;
  try { const info = dayInfo(S.day); return /market/i.test((info && info.title) || ''); } catch (e) { return false; }
}
export function sellPriceFor(S, crop) {
  let price = crop.sellPrice ?? 8;
  if (isMarketDay(S)) {
    const season = seasonForDay(S.day, S.mode);
    if (crop.season === season || crop.season === 'all') price = Math.round(price * (NUM.seasonPriceMult ?? 1.25));
  }
  return price;
}
function earn(S, amt) { S.dayEarned = (S.dayEarned || 0) + amt; }
// Mirror sim/actions.js feedback: every economy result is toasted, failures buzz, successes ring.
// successEvt: 'sfx:buy' for purchases, 'sfx:coin' for sells / order fulfilment.
function finish(S, res, successEvt) {
  if (res && res.msg) pushToast(S, res.msg);
  if (res && res.ok === false) emit('sfx:error', {});
  else if (res && res.ok && successEvt) emit(successEvt, {});
  return res;
}

export function buySeed(S, id) {
  const crop = cropById(id);
  if (!crop) return finish(S, { ok: false, msg: 'Unknown seed.' }, 'sfx:buy');
  const cost = crop.seedCost ?? 5;
  if (S.coins < cost) return finish(S, { ok: false, msg: `Need ${cost} coins for ${crop.name} seeds.` }, 'sfx:buy');
  S.coins -= cost; S.seeds[id] = (S.seeds[id] || 0) + 1;
  return finish(S, { ok: true, msg: `Bought 1 ${crop.name} seed.` }, 'sfx:buy');
}
export function buyFertilizer(S) {
  const cost = NUM.fertilizerPrice ?? NUM.fertilizerCost ?? 12;
  if (S.coins < cost) return finish(S, { ok: false, msg: `Need ${cost} coins for fertilizer.` }, 'sfx:buy');
  S.coins -= cost; S.fertilizer += 1;
  return finish(S, { ok: true, msg: 'Bought 1 fertilizer.' }, 'sfx:buy');
}
export function buyUpgrade(S, id) {
  const list = Array.isArray(UPGRADES) ? UPGRADES : Object.values(UPGRADES || {});
  const up = list.find((u) => u.id === id);
  if (!up) return finish(S, { ok: false, msg: 'Unknown upgrade.' }, 'sfx:buy');
  if (id === 'can' || id === 'can2') {
    const cur = S.upgrades.can || 1;
    if (cur >= 2) return finish(S, { ok: false, msg: 'Watering can is fully upgraded.' }, 'sfx:buy');
    const cost = up.price ?? up.cost ?? 80;
    if (S.coins < cost) return finish(S, { ok: false, msg: `Need ${cost} coins for the can upgrade.` }, 'sfx:buy');
    S.coins -= cost; S.upgrades.can = 2;
    return finish(S, { ok: true, msg: 'Watering can upgraded (Copper Can).' }, 'sfx:buy');
  }
  if (S.upgrades[id]) return finish(S, { ok: false, msg: 'Already owned.' }, 'sfx:buy');
  const cost = up.price ?? up.cost ?? 50;
  if (S.coins < cost) return finish(S, { ok: false, msg: `Need ${cost} coins for ${up.name || id}.` }, 'sfx:buy');
  S.coins -= cost; S.upgrades[id] = true;
  return finish(S, { ok: true, msg: `Bought ${up.name || id}.` }, 'sfx:buy');
}
export function sellOne(S, id) {
  const crop = cropById(id);
  if (!crop || (S.harvestInv[id] || 0) <= 0) return finish(S, { ok: false, msg: 'Nothing to sell.' }, 'sfx:coin');
  S.harvestInv[id] -= 1;
  const price = sellPriceFor(S, crop);
  S.coins += price; earn(S, price); S.stats.salesCoins = (S.stats.salesCoins||0) + price; S.stats.sold++; S.stats.coinsEarned += price; S.stats.score += price;
  return finish(S, { ok: true, msg: `Sold 1 ${crop.name} for ${price} coins.` }, 'sfx:coin');
}
export function sellAll(S) {
  let total = 0; let count = 0;
  for (const crop of CROPS) {
    const n = S.harvestInv[crop.id] || 0;
    if (n > 0) { total += n * sellPriceFor(S, crop); count += n; S.harvestInv[crop.id] = 0; }
  }
  if (!count) return finish(S, { ok: false, msg: 'Nothing harvested to sell yet.', total: 0 }, 'sfx:coin');
  S.coins += total; earn(S, total); S.stats.salesCoins = (S.stats.salesCoins||0) + total; S.stats.sold += count; S.stats.coinsEarned += total; S.stats.score += total;
  return finish(S, { ok: true, msg: `Sold ${count} item(s) for ${total} coins.`, total }, 'sfx:coin');
}
export function fulfilOrder(S, idx) {
  const order = S.orders[idx];
  if (!order) return finish(S, { ok: false, msg: 'No such order.' }, 'sfx:coin');
  for (const [id, qty] of Object.entries(order.wants)) {
    if ((S.harvestInv[id] || 0) < qty) return finish(S, { ok: false, msg: 'Not enough harvested crops for this order yet.' }, 'sfx:coin');
  }
  for (const [id, qty] of Object.entries(order.wants)) S.harvestInv[id] -= qty;
  S.orders.splice(idx, 1);
  S.coins += order.reward; earn(S, order.reward); S.stats.orderCoins = (S.stats.orderCoins||0) + order.reward; S.stats.ordersDone++; S.stats.coinsEarned += order.reward; S.stats.score += order.reward;
  return finish(S, { ok: true, msg: `Order fulfilled! +${order.reward} coins.` }, 'sfx:coin');
}
export default { buySeed, buyUpgrade, buyFertilizer, sellAll, sellOne, fulfilOrder };
