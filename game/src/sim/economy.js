// sim/economy.js — buySeed, buyUpgrade, sellAll, sellOne, fulfilOrder: all coin movements live here.
import { CROPS } from '../data/crops.js';
import { UPGRADES } from '../data/upgrades.js';
import { NUM } from '../data/numbers.js';
import { cropById } from './growth.js';
import { seasonForDay } from './state.js';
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

export function buySeed(S, id) {
  const crop = cropById(id);
  if (!crop) return { ok: false, msg: 'Unknown seed.' };
  const cost = crop.seedCost ?? 5;
  if (S.coins < cost) return { ok: false, msg: `Need ${cost} coins for ${crop.name} seeds.` };
  S.coins -= cost; S.seeds[id] = (S.seeds[id] || 0) + 1;
  emit('sfx:buy', { id });
  return { ok: true, msg: `Bought 1 ${crop.name} seed.` };
}
export function buyFertilizer(S) {
  const cost = NUM.fertilizerPrice ?? NUM.fertilizerCost ?? 12;
  if (S.coins < cost) return { ok: false, msg: `Need ${cost} coins for fertilizer.` };
  S.coins -= cost; S.fertilizer += 1;
  emit('sfx:buy', { id: 'fertilizer' });
  return { ok: true, msg: 'Bought 1 fertilizer.' };
}
export function buyUpgrade(S, id) {
  const list = Array.isArray(UPGRADES) ? UPGRADES : Object.values(UPGRADES || {});
  const up = list.find((u) => u.id === id);
  if (!up) return { ok: false, msg: 'Unknown upgrade.' };
  if (id === 'can' || id === 'can2') {
    const cur = S.upgrades.can || 1;
    if (cur >= 2) return { ok: false, msg: 'Watering can is fully upgraded.' };
    const cost = up.price ?? up.cost ?? 80;
    if (S.coins < cost) return { ok: false, msg: `Need ${cost} coins for the can upgrade.` };
    S.coins -= cost; S.upgrades.can = 2;
    emit('sfx:buy', { id });
    return { ok: true, msg: 'Watering can upgraded (Copper Can).' };
  }
  if (S.upgrades[id]) return { ok: false, msg: 'Already owned.' };
  const cost = up.price ?? up.cost ?? 50;
  if (S.coins < cost) return { ok: false, msg: `Need ${cost} coins for ${up.name || id}.` };
  S.coins -= cost; S.upgrades[id] = true;
  emit('sfx:buy', { id });
  return { ok: true, msg: `Bought ${up.name || id}.` };
}
export function sellOne(S, id) {
  const crop = cropById(id);
  if (!crop || (S.harvestInv[id] || 0) <= 0) return { ok: false, msg: 'Nothing to sell.' };
  S.harvestInv[id] -= 1;
  const price = sellPriceFor(S, crop);
  S.coins += price; earn(S, price); S.stats.sold++; S.stats.coinsEarned += price; S.stats.score += price;
  emit('sfx:sell', { id });
  return { ok: true, msg: `Sold 1 ${crop.name} for ${price} coins.` };
}
export function sellAll(S) {
  let total = 0; let count = 0;
  for (const crop of CROPS) {
    const n = S.harvestInv[crop.id] || 0;
    if (n > 0) { total += n * sellPriceFor(S, crop); count += n; S.harvestInv[crop.id] = 0; }
  }
  if (!count) return { ok: false, msg: 'Nothing harvested to sell yet.', total: 0 };
  S.coins += total; earn(S, total); S.stats.sold += count; S.stats.coinsEarned += total; S.stats.score += total;
  emit('sfx:sell', { all: true });
  return { ok: true, msg: `Sold ${count} item(s) for ${total} coins.`, total };
}
export function fulfilOrder(S, idx) {
  const order = S.orders[idx];
  if (!order) return { ok: false, msg: 'No such order.' };
  for (const [id, qty] of Object.entries(order.wants)) {
    if ((S.harvestInv[id] || 0) < qty) return { ok: false, msg: 'Not enough harvested crops for this order yet.' };
  }
  for (const [id, qty] of Object.entries(order.wants)) S.harvestInv[id] -= qty;
  S.orders.splice(idx, 1);
  S.coins += order.reward; earn(S, order.reward); S.stats.ordersDone++; S.stats.coinsEarned += order.reward; S.stats.score += order.reward;
  emit('sfx:order', { idx });
  return { ok: true, msg: `Order fulfilled! +${order.reward} coins.` };
}
export default { buySeed, buyUpgrade, buyFertilizer, sellAll, sellOne, fulfilOrder };
