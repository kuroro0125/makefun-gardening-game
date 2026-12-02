// sim/pestSystem.js — maybeSpawnPests(S) and overnightPestDamage(S); pest definitions come from data/pests.js; scarecrow halves spawns, a crow may steal a mature crop.
import { WEATHERS } from '../data/weatherTable.js';
import { NUM } from '../data/numbers.js';
import { PESTS as PEST_DATA, pestById } from '../data/pests.js';
import { cropById } from './growth.js';

// Spawnable pests = every data pest except the crow (the crow stays the separate ripe-crop steal event).
export const SPAWNABLE_PEST_IDS = Object.keys(PEST_DATA).filter((id) => id !== 'crow');
export const PESTS = SPAWNABLE_PEST_IDS.map((id) => ({ id, name: PEST_DATA[id].name, damage: PEST_DATA[id].damage }));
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
    const pestId = SPAWNABLE_PEST_IDS[Math.floor(rng() * SPAWNABLE_PEST_IDS.length)];
    const pest = pestById(pestId);
    S.plots[idx].pest = pestId;
    const crop = cropById(S.plots[idx].crop);
    notes.push(`${pest ? pest.name : pestId} appeared on ${crop ? crop.name : 'a crop'} in bed ${idx + 1}.`);
    // 40% chance of a second pest the same night, on a different eligible plot.
    if (rng() < 0.40) {
      const others = planted.filter((i) => i !== idx && S.plots[i].crop && !S.plots[i].pest);
      if (others.length) {
        const idx2 = others[Math.floor(rng() * others.length)];
        const pestId2 = SPAWNABLE_PEST_IDS[Math.floor(rng() * SPAWNABLE_PEST_IDS.length)];
        const pest2 = pestById(pestId2);
        S.plots[idx2].pest = pestId2;
        const crop2 = cropById(S.plots[idx2].crop);
        notes.push(`${pest2 ? pest2.name : pestId2} appeared on ${crop2 ? crop2.name : 'a crop'} in bed ${idx2 + 1}.`);
      }
    }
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
  for (let i = 0; i < S.plots.length; i++) {
    const p = S.plots[i];
    if (!p.crop || !p.pest) continue;
    const pest = pestById(p.pest);
    const dmg = pest ? (pest.damage ?? NUM.pestHealthLoss ?? 14) : (NUM.pestHealthLoss ?? 14);
    const priorHurt = p.lastHurt; // chronic cause (e.g. drought/waterlogging) recorded before tonight's pest damage
    p.health -= dmg;
    p.lastHurt = 'pest left untreated';
    if (p.health <= 0) {
      const crop = cropById(p.crop);
      notes.push(`Pests destroyed ${crop ? crop.name : 'a crop'} in bed ${i + 1}.`);
      S.stats.pestLoss++; S.stats.wilted++;
      if (!S.wiltCauses) S.wiltCauses = [];
      // Attribute to a prior chronic cause only when the crop was already dying (healthBefore <= 25);
      // a healthy crop killed by pests alone is a pest death.
      const healthBefore = p.health + dmg;
      const cause = (priorHurt && healthBefore <= 25) ? priorHurt : 'pest left untreated';
      S.wiltCauses.push(`Day ${S.day}: ${crop ? crop.name : 'Crop'} wilted — ${cause}`);
      p.crop = null; p.age = 0; p.stage = 0; p.health = 100; p.pest = null; p.fertilized = false; p.lastHurt = null;
    }
  }
  return notes;
}
export default { maybeSpawnPests, overnightPestDamage, PESTS };
