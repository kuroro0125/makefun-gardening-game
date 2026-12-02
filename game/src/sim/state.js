// sim/state.js — createState(mode) and newPlot(): the single source of game state (shape fixed by the architecture contract).
import { NUM } from '../data/numbers.js';
import { CROPS } from '../data/crops.js';

export function newPlot() {
  return { crop: null, age: 0, stage: 0, moisture: NUM.startMoisture ?? 55, health: NUM.healthStart ?? 100, pest: null, fertilized: false, lastHurt: null };
}
export function seasonForDay(day, mode) {
  if (mode === 'season') return day <= 7 ? 'spring' : 'summer';
  const cycle = Math.floor((day - 1) / 7) % 2;
  return cycle === 0 ? 'spring' : 'summer';
}
export function createState(mode = 'season') {
  const maxEnergy = NUM.maxEnergy ?? NUM.startEnergy ?? 20;
  const seeds = {};
  for (const c of CROPS) seeds[c.id] = 0;
  seeds.radish = 4; seeds.lettuce = 3; seeds.carrot = 3;
  const S = {
    mode: mode === 'free' ? 'free' : 'season',
    screen: 'title',
    day: 1,
    coins: NUM.startCoins ?? NUM.startingCoins ?? 60,
    energy: maxEnergy,
    maxEnergy,
    tool: 'seed',
    selectedSeed: CROPS[0] ? CROPS[0].id : 'radish',
    plots: Array.from({ length: 48 }, () => newPlot()),
    seeds,
    harvestInv: {},
    orders: [],
    upgrades: { can: 1, sprinkler: false, scarecrow: false, extraBeds: false, compost: false, greenhouse: false },
    fertilizer: 0,
    ledger: {},
    wiltCauses: [],
    dayEarned: 0,
    records: null,
    weather: 'sunny',
    forecast: 'sunny',
    stats: { planted: 0, watered: 0, harvested: 0, sold: 0, ordersDone: 0, coinsEarned: 0, score: 0, salesCoins: 0, orderCoins: 0, wilted: 0, pestLoss: 0, springHarvests: 0, summerHarvests: 0 },
    journal: [{ day: 1, text: 'A little garden, and a whole season ahead. Time to grow, day by day.' }],
    achievements: {},
    toasts: [],
    startedAt: Date.now(),
    ended: false,
  };
  for (const c of CROPS) S.harvestInv[c.id] = 0;
  return S;
}
export function isPlotLocked(S, idx) {
  return idx >= 32 && !(S.upgrades && S.upgrades.extraBeds);
}
export function pushToast(S, text) {
  S.toasts.push({ text, t: Date.now() });
  if (S.toasts.length > 5) S.toasts.shift();
}
export function addJournal(S, text) { S.journal.push({ day: S.day, text }); }
export default createState;
