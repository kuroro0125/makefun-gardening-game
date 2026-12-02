// sim/weatherSystem.js — rollWeather(S, rng) weighted by season; applyWeatherMorning(S) applies rain/sun effects.
import { WEATHERS } from '../data/weatherTable.js';
import { NUM } from '../data/numbers.js';
import { seasonForDay } from './state.js';

const SPRING_WEIGHTS = { sunny: 30, cloudy: 22, rain: 24, breeze: 12, downpour: 5, frost: 4, golden: 3 };
const SUMMER_WEIGHTS = { sunny: 34, drywind: 16, breeze: 14, rain: 14, cloudy: 12, downpour: 6, golden: 4 };
export function rollWeather(S, rng) {
  const season = seasonForDay(S.day, S.mode);
  const table = season === 'summer' ? SUMMER_WEIGHTS : SPRING_WEIGHTS;
  const ids = Object.keys(WEATHERS).filter((id) => table[id] != null);
  const pool = ids.length ? ids : Object.keys(WEATHERS);
  let total = 0; for (const id of pool) total += table[id] ?? 10;
  let roll = rng() * total;
  for (const id of pool) { roll -= table[id] ?? 10; if (roll <= 0) return id; }
  return pool[pool.length - 1];
}
export function applyWeatherMorning(S) {
  const w = WEATHERS[S.weather];
  if (!w) return [];
  const notes = [];
  const add = w.moisture ?? 0;
  if (add !== 0) {
    for (const p of S.plots) if (p.crop) p.moisture = Math.max(0, Math.min(100, p.moisture + add));
    if (add > 0) notes.push(`${w.name} watered the garden (+${add} moisture).`);
  }
  const frostHarm = S.weather === 'frost' && !(S.upgrades && S.upgrades.greenhouse);
  if (S.weather === 'downpour' || frostHarm) {
    for (const p of S.plots) if (p.crop) p.health = Math.max(1, p.health - (NUM.stormHealthLoss ?? 8));
    notes.push('The harsh weather battered the crops a little.');
  }
  return notes;
}
export default { rollWeather, applyWeatherMorning };
