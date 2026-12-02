// sim/pestSystem.js — maybeSpawnPests(S) and overnightPestDamage(S); scarecrow halves spawns, a crow may steal a mature crop.
import { WEATHERS } from '../data/weatherTable.js';
import { NUM } from '../data/numbers.js';
import { cropById } from './growth.js';

export const PESTS = [
  { id: 'aphid', name: 'Aphids' },
  { id: 'caterpillar', name: 'Caterpillar' },
  { id: 'snail', name: 'Snail' },
];
export function maybeSpawnPests(S, rng) {
  const notes = [];
  const w = WEATHERS[S.weather] || {};
  const base = NUM.pestBaseChance ?? NUM.pestChance ?? 0.10;
  let chance = base * (w.pestMod ?? 1);
  if (S.upgrades.scarecrow) chance *= 0.5;
  const planted = S.plots.map((p, i) => (p.crop && !p.pest ? i : -1)).filter((i) => i >= 0);
  if (!planted.length) return notes;
  if (rng() < chance) {
    const idx = planted[Math.floor(rng() * planted.length)];
    const pest = PESTS[Math.floor(rng() * PESTS.length)];
    S.plots[idx].pest = pest.id;
    const crop = cropById(S.plots[idx].crop);
    notes.push(`${pest.name} appeared on ${crop ? crop.name : 'a crop'} in bed ${idx + 1}.`);
  }
  // Crow event: may steal one mature crop; scarecrow prevents it entirely.
  const crowChance = NUM.crowChance ?? 0.07;
  if (!S.upgrades.scarecrow && rng() < crowChance) {
    const mature = S.plots.map((p, i) => (p.crop && p.stage >= 4 ? i : -1)).filter((i) => i >= 0);
    if (mature.length) {
      const idx = mature[Math.floor(rng() * mature.length)];
      const crop = cropById(S.plots[idx].crop);
      S.plots[idx].crop = null; S.plots[idx].age = 0; S.plots[idx].stage = 0; S.plots[idx].pest = null; S.plots[idx].fertilized = false;
      S.stats.pestLoss++;
      notes.push(`A crow stole a ripe ${crop ? crop.name : 'crop'} from bed ${idx + 1}!`);
    }
  }
  return notes;
}
export function overnightPestDamage(S) {
  const notes = [];
  const dmg = NUM.pestHealthLoss ?? 14;
  for (let i = 0; i < S.plots.length; i++) {
    const p = S.plots[i];
    if (!p.crop || !p.pest) continue;
    p.health -= dmg;
    if (p.health <= 0) {
      const crop = cropById(p.crop);
      notes.push(`Pests destroyed ${crop ? crop.name : 'a crop'} in bed ${i + 1}.`);
      S.stats.pestLoss++; S.stats.wilted++;
      p.crop = null; p.age = 0; p.stage = 0; p.health = 100; p.pest = null; p.fertilized = false;
    }
  }
  return notes;
}
export default { maybeSpawnPests, overnightPestDamage, PESTS };
