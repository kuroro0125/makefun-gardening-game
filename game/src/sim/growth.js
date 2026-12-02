// sim/growth.js — overnightGrowth(S): per-plot growth, drying handled by dayCycle; returns dawn change notes.
import { CROPS } from '../data/crops.js';
import { WEATHERS } from '../data/weatherTable.js';
import { NUM } from '../data/numbers.js';
import { seasonForDay } from './state.js';

export function cropById(id) { return CROPS.find((c) => c.id === id) || null; }
export function stageForAge(crop, age) {
  if (!crop || age <= 0) return 0;
  const ratio = age / Math.max(1, crop.growDays);
  if (ratio >= 1) return 4;
  return Math.min(3, 1 + Math.floor(ratio * 3));
}
export function overnightGrowth(S, rng) {
  const notes = [];
  const weather = WEATHERS[S.weather] || WEATHERS.sunny || { growthMod: 1 };
  const growthMod = weather.growthMod ?? 1;
  const season = seasonForDay(S.day, S.mode);
  for (let i = 0; i < S.plots.length; i++) {
    const p = S.plots[i];
    if (!p.crop) continue;
    const crop = cropById(p.crop);
    if (!crop) { p.crop = null; continue; }
    const [lo, hi] = crop.water || [30, 80];
    const slack = NUM.wetBandSlack ?? NUM.wetSlack ?? 0;
    const inBand = p.moisture >= lo && p.moisture <= hi + slack;
    const tooDry = p.moisture < lo;
    const tooWet = p.moisture > hi + slack;
    if (inBand) {
      let gain = growthMod;
      if (p.fertilized) gain += NUM.fertilizerGrowthBonus ?? 0.5;
      if (crop.season === season || crop.season === 'all') gain += NUM.seasonBonus ?? 0.25;
      p.age += gain;
      p.health = Math.min(100, p.health + (NUM.healthRegen ?? 6));
      const ns = stageForAge(crop, p.age);
      if (ns > p.stage) { p.stage = ns; if (ns === 4) notes.push(`${crop.name} is ready to harvest.`); }
    } else if (tooDry) {
      p.health -= NUM.wiltHealthLoss ?? NUM.dryHealthLoss ?? 18;
      notes.push(`${crop.name} in bed ${i + 1} is thirsty and did not grow.`);
    } else if (tooWet) {
      p.health -= NUM.wetHealthLoss ?? 10;
      notes.push(`${crop.name} in bed ${i + 1} is waterlogged.`);
    }
    if (p.health <= 0) {
      notes.push(`${crop.name} in bed ${i + 1} wilted.`);
      S.stats.wilted++;
      p.crop = null; p.age = 0; p.stage = 0; p.health = 100; p.pest = null; p.fertilized = false;
    }
  }
  return notes;
}
export default overnightGrowth;
