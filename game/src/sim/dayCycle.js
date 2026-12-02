// sim/dayCycle.js — sleep(S): the overnight resolution (growth, drying, pests, weather, orders, journal, achievements, season end).
import { NUM } from '../data/numbers.js';
import { WEATHERS } from '../data/weatherTable.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { makeRng } from '../engine/rng.js';
import { emit } from '../engine/events.js';
import { overnightGrowth } from './growth.js';
import { rollWeather, applyWeatherMorning } from './weatherSystem.js';
import { maybeSpawnPests, overnightPestDamage } from './pestSystem.js';
import { genOrders, expireOrders } from './ordersSystem.js';
import { seasonForDay, addJournal } from './state.js';
import { storeRecord } from './saveGame.js';

// Deterministic per-day rng so a given run replays identically for screenshots/tests.
function dayRng(S) { return makeRng(1000 + S.day * 131 + (S.startedAt % 997)).next; }

export function checkAchievements(S) {
  const newly = [];
  const list = Array.isArray(ACHIEVEMENTS) ? ACHIEVEMENTS : [];
  for (const a of list) {
    if (!a || !a.id || S.achievements[a.id]) continue;
    let hit = false;
    const st = S.stats;
    const key = a.check || a.id;
    const unlocked = S.upgrades.extraBeds ? 48 : 32;
    const plantedCount = S.plots.filter((p) => p.crop).length;
    if (a.stat && st[a.stat] != null) hit = st[a.stat] >= (a.target ?? a.count ?? 1);
    else if (key === 'firstHarvest' || a.id === 'first-harvest') hit = st.harvested >= 1;
    else if (key === 'harvest10') hit = st.harvested >= 10;
    else if (key === 'orders5' || a.id === 'first-order') hit = st.ordersDone >= (key === 'orders5' ? 5 : 1);
    else if (key === 'coins500' || a.id === 'rich') hit = S.coins >= 500;
    else if (key === 'richDay') hit = (S.dayEarned || 0) >= 100;
    else if (key === 'fullGarden') hit = plantedCount >= unlocked;
    else if (key === 'pumpkinGrown') hit = (S.harvestInv.pumpkin || 0) > 0 || ((S.ledger && S.ledger.pumpkin) || 0) > 0;
    else if (key === 'pestSpray5') hit = (st.sprayed || 0) >= 5;
    else if (key === 'rainHarvest') hit = (st.rainHarvests || 0) >= 1;
    else if (key === 'allSeasons') hit = (st.springHarvests || 0) >= 1 && (st.summerHarvests || 0) >= 1 && S.day >= 8;
    else if (key === 'wiltFree') hit = S.day >= 8 && st.wilted === 0 && st.harvested >= 1;
    else if (key === 'freeWeek') hit = S.mode === 'season' && S.ended === true;
    else if (a.id === 'green-thumb') hit = st.planted >= 20;
    else if (a.id === 'harvest-25') hit = st.harvested >= 25;
    if (hit) { S.achievements[a.id] = true; newly.push(a); }
  }
  return newly;
}

export function sleep(S) {
  if (S.ended) return { notes: [] };
  const rng = dayRng(S);
  const notes = [];
  // 1) Growth uses today's moisture, then 2) pests feed, 3) beds dry overnight.
  notes.push(...overnightGrowth(S, rng));
  notes.push(...overnightPestDamage(S));
  const w = WEATHERS[S.weather] || {};
  const dryBase = NUM.dryRate ?? NUM.dailyDry ?? 22;
  const weatherDry = S.weather === 'rain' || S.weather === 'downpour' ? -18 : (S.weather === 'drywind' || S.weather === 'sunny' ? 8 : 0);
  for (const p of S.plots) {
    let dry = dryBase + weatherDry;
    if (S.upgrades.compost) dry *= (NUM.compostRetain ?? 0.7);
    if (S.upgrades.sprinkler && p.crop) p.moisture = Math.min(100, p.moisture + (NUM.sprinklerPower ?? 12));
    p.moisture = Math.max(0, Math.min(100, p.moisture - dry));
    if (!p.crop) p.moisture = Math.max(20, p.moisture); // empty beds rest at a baseline
  }
  notes.push(...maybeSpawnPests(S, rng));
  // 4) Orders: expire, then top up.
  notes.push(...expireOrders(S));
  // 5) Advance the day and the weather (forecast becomes today).
  const wasLastDay = S.mode === 'season' && S.day >= (NUM.totalDays ?? NUM.seasonDays ?? 14);
  S.day += 1;
  S.weather = S.forecast || rollWeather(S, rng);
  S.forecast = rollWeather(S, rng);
  notes.push(...applyWeatherMorning(S));
  if (S.orders.length < (NUM.maxOrders ?? 3)) genOrders(S, 1, rng);
  // 6) Dawn: energy restored, journal written. (dayEarned resets AFTER achievements are judged below.)
  S.energy = S.maxEnergy;
  const season = seasonForDay(S.day, S.mode);
  const wname = (WEATHERS[S.weather] && WEATHERS[S.weather].name) || S.weather;
  const summary = notes.length ? notes.slice(0, 3).join(' ') : 'A quiet night. The garden slept well.';
  addJournal(S, `Day ${S.day} (${season}) — ${wname}. ${summary}`);
  emit('day:dawn', { day: S.day, notes });
  // 7) Achievements + season end.
  const fresh = checkAchievements(S);
  for (const a of fresh) { S.toasts.push({ text: `Achievement: ${a.name || a.id}`, t: Date.now() }); emit('achievement', { id: a.id }); }
  if (wasLastDay) {
    S.day = NUM.totalDays ?? NUM.seasonDays ?? 14;
    S.screen = 'results'; S.ended = true;
    S.records = storeRecord(S);
    emit('game:end', { day: S.day });
    // Season has now ended: judge achievements that require the season to be over (e.g. freeWeek).
    const freshAfterEnd = checkAchievements(S);
    for (const a of freshAfterEnd) { S.toasts.push({ text: `Achievement: ${a.name || a.id}`, t: Date.now() }); emit('achievement', { id: a.id }); }
  }
  // New day starts now: reset per-day earnings only after yesterday's achievements were judged.
  S.dayEarned = 0;
  return { notes };
}
export default sleep;
