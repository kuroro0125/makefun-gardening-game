// sim/actions.js — doPlotAction(S, plotIdx): applies the current tool to one plot; returns {ok, msg} for toasts and emits sfx hooks.
import { NUM } from '../data/numbers.js';
import { cropById } from './growth.js';
import { isPlotLocked, pushToast, seasonForDay } from './state.js';
import { emit } from '../engine/events.js';

function spendEnergy(S, n = 1) {
  if (S.energy < n) return false;
  S.energy -= n; return true;
}
export function doPlotAction(S, plotIdx) {
  let res;
  if (plotIdx < 0 || plotIdx >= S.plots.length) res = { ok: false, msg: 'No bed there.' };
  else if (isPlotLocked(S, plotIdx)) res = { ok: false, msg: 'Locked — buy Extra Beds to open this row.' };
  else {
    const p = S.plots[plotIdx];
    if (S.tool === 'seed') res = plant(S, p);
    else if (S.tool === 'can') res = water(S, p);
    else if (S.tool === 'hands') res = hands(S, p);
    else if (S.tool === 'spray') res = spray(S, p);
    else if (S.tool === 'fert') res = fert(S, p);
    else res = { ok: false, msg: 'Pick a tool first.' };
  }
  if (res && res.ok === false) emit('sfx:error', {});
  if (res && res.msg) pushToast(S, res.msg);
  return res;
}
function plant(S, p) {
  if (p.crop) return { ok: false, msg: 'That bed is already planted.' };
  const id = S.selectedSeed;
  const crop = cropById(id);
  if (!crop) return { ok: false, msg: 'Pick a seed first.' };
  if ((S.seeds[id] || 0) <= 0) return { ok: false, msg: `No ${crop.name} seeds left — buy more in the shop.` };
  if (!spendEnergy(S, NUM.plantEnergy ?? 1)) return { ok: false, msg: 'Too tired — sleep to restore energy.' };
  S.seeds[id] -= 1;
  p.crop = id; p.age = 0; p.stage = 0; p.health = 100; p.pest = null; p.lastHurt = null;
  if (S.fertilizer > 0 && S.upgrades.compost) { /* compost passive handled in dayCycle */ }
  S.stats.planted++;
  emit('sfx:plant', { crop: id });
  return { ok: true, msg: `Planted ${crop.name}.` };
}
function water(S, p) {
  if (!p.crop) return { ok: false, msg: 'Nothing growing there to water.' };
  if (!spendEnergy(S, NUM.waterEnergy ?? 1)) return { ok: false, msg: 'Too tired — sleep to restore energy.' };
  const lvl = S.upgrades.can || 1;
  const power = lvl >= 2 ? (NUM.canPower2 ?? (NUM.canPower ?? 45) * lvl) : (NUM.canPower ?? 45);
  p.moisture = Math.min(100, p.moisture + power);
  S.stats.watered++;
  emit('sfx:water', {});
  const crop = cropById(p.crop);
  if (crop && crop.water && p.moisture > crop.water[1] + (NUM.wetBandSlack ?? 0)) return { ok: true, msg: `Careful — waterlogged (moisture ${Math.round(p.moisture)}). ${crop.name} likes ${crop.water[0]}–${crop.water[1]}.` };
  return { ok: true, msg: `Watered (moisture ${Math.round(p.moisture)}).` };
}
function hands(S, p) {
  if (p.crop && p.stage >= 4) {
    if (!spendEnergy(S, NUM.harvestEnergy ?? 1)) return { ok: false, msg: 'Too tired — sleep to restore energy.' };
    const crop = cropById(p.crop);
    const y = crop ? (crop.yield ?? 1) : 1;
    S.harvestInv[p.crop] = (S.harvestInv[p.crop] || 0) + y;
    if (!S.ledger) S.ledger = {};
    S.ledger[p.crop] = (S.ledger[p.crop] || 0) + y;
    const calSeason = seasonForDay(S.day, S.mode);
    if (calSeason === 'spring') S.stats.springHarvests = (S.stats.springHarvests || 0) + y;
    if (calSeason === 'summer') S.stats.summerHarvests = (S.stats.summerHarvests || 0) + y;
    S.stats.harvested += y;
    if (S.weather === 'rain' || S.weather === 'downpour') S.stats.rainHarvests = (S.stats.rainHarvests || 0) + y;
    const name = crop ? crop.name : 'crop';
    p.crop = null; p.age = 0; p.stage = 0; p.health = 100; p.pest = null; p.fertilized = false;
    emit('sfx:harvest', {});
    return { ok: true, msg: `Harvested ${y} ${name}!` };
  }
  if (p.crop && p.health <= 0) {
    p.crop = null; p.age = 0; p.stage = 0; p.health = 100; p.pest = null; p.fertilized = false;
    emit('sfx:clear', {});
    return { ok: true, msg: 'Cleared the wilted crop.' };
  }
  if (!p.crop && p.pest) { p.pest = null; return { ok: true, msg: 'Cleared the bed.' }; }
  if (!p.crop) return { ok: false, msg: 'Empty bed — plant a seed here.' };
  const crop = cropById(p.crop);
  return { ok: false, msg: `${crop ? crop.name : 'Crop'} is still growing (stage ${p.stage}/4).` };
}
function spray(S, p) {
  if (!p.pest) return { ok: false, msg: 'No pests on this bed.' };
  const cost = NUM.pestSprayCost ?? 3;
  if (S.coins < cost) return { ok: false, msg: `Need ${cost} coins for pest spray.` };
  if (!spendEnergy(S, NUM.sprayEnergy ?? NUM.pestSprayEnergy ?? 1)) return { ok: false, msg: 'Too tired — sleep to restore energy.' };
  S.coins -= cost;
  p.pest = null;
  S.stats.sprayed = (S.stats.sprayed || 0) + 1;
  emit('sfx:spray', {});
  return { ok: true, msg: 'Pests cleared.' };
}
function fert(S, p) {
  if (!p.crop) return { ok: false, msg: 'Fertilizer needs a growing crop.' };
  if (p.fertilized) return { ok: false, msg: 'Already fertilized.' };
  if ((S.fertilizer || 0) <= 0) return { ok: false, msg: 'No fertilizer — buy some in the shop.' };
  if (!spendEnergy(S, NUM.clearEnergy ?? 1)) return { ok: false, msg: 'Too tired — sleep to restore energy.' };
  p.fertilized = true;
  S.fertilizer -= 1;
  emit('sfx:fertilize', {});
  return { ok: true, msg: 'Fertilized — it will grow faster.' };
}
export function applyFertilizer(S, plotIdx) {
  const p = S.plots[plotIdx];
  if (!p || !p.crop) return { ok: false, msg: 'Fertilizer needs a growing crop.' };
  if (S.fertilizer <= 0) return { ok: false, msg: 'No fertilizer — buy some in the shop.' };
  if (p.fertilized) return { ok: false, msg: 'Already fertilized.' };
  S.fertilizer -= 1; p.fertilized = true;
  emit('sfx:fertilize', {});
  return { ok: true, msg: 'Fertilized — it will grow faster.' };
}
export default doPlotAction;
