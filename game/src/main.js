// main.js — SUNPATCH boot: canvas, state, screen router, input routing, URL params (?shot=, ?selftest=1).
import { createState } from './sim/state.js';
import { doPlotAction } from './sim/actions.js';
import { sleep } from './sim/dayCycle.js';
import { genOrders } from './sim/ordersSystem.js';
import { makeRng } from './engine/rng.js';
import { createLoop } from './engine/gameLoop.js';
import { plotIndexAt, canvasPoint } from './engine/input.js';
import { rollWeather } from './sim/weatherSystem.js';
import { sellAll, fulfilOrder, buyUpgrade, buyFertilizer, buySeed } from './sim/economy.js';
import { on, emit } from './engine/events.js';
import { loadRecords } from './sim/saveGame.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = parseInt(params.get('seed') || '7', 10) || 7;

// Presentation modules land in parallel; load them defensively so the sim boots alone too.
async function loadOptional(path) { try { return await import(path); } catch (e) { return null; } }
const worldMod = await loadOptional('./render/worldRenderer.js');
const hudMod = await loadOptional('./hud/hud.js');
const titleMod = await loadOptional('./ui/titleScreen.js');
const journalMod = await loadOptional('./ui/journalScreen.js');
const almanacMod = await loadOptional('./ui/almanacScreen.js');
const resultsMod = await loadOptional('./ui/resultsScreen.js');
const helpMod = await loadOptional('./ui/helpOverlay.js');
const shotsMod = await loadOptional('./meta/shots.js');
const selftestMod = await loadOptional('./meta/selftest.js');
const sfxMod = await loadOptional('./audio/sfx.js');
const ambienceMod = await loadOptional('./audio/ambience.js');

// Audio wiring: subscribe the internal bus sfx events to the sfx player; ambience starts on first gesture.
let ambienceStarted = false;
let lastAmbienceWeather = null;
function playSfxSafe(name) { try { if (sfxMod && sfxMod.playSfx) sfxMod.playSfx(name); } catch (e) { /* audio never breaks the game */ } }
try {
  const SFX_MAP = { 'sfx:plant': 'plant', 'sfx:water': 'water', 'sfx:harvest': 'harvest', 'sfx:coin': 'coin', 'sfx:sell': 'coin', 'sfx:buy': 'coin', 'sfx:order': 'coin', 'sfx:error': 'error', 'sfx:sleep': 'sleep', 'sfx:click': 'click', 'sfx:clear': 'click', 'sfx:spray': 'water', 'sfx:fertilize': 'plant' };
  for (const [evt, name] of Object.entries(SFX_MAP)) on(evt, () => playSfxSafe(name));
  on('day:dawn', () => playSfxSafe('sleep'));
} catch (e) { /* audio wiring is defensive */ }
function ensureAmbience() {
  try {
    if (!ambienceMod) return;
    if (!ambienceStarted && ambienceMod.startAmbience) { ambienceMod.startAmbience(S); ambienceStarted = true; lastAmbienceWeather = S.weather; }
    else if (ambienceMod.updateAmbience) ambienceMod.updateAmbience(S);
  } catch (e) { /* ignore */ }
}
function syncAmbienceWeather() {
  try {
    if (ambienceStarted && ambienceMod && ambienceMod.updateAmbience && S.weather !== lastAmbienceWeather) { ambienceMod.updateAmbience(S); lastAmbienceWeather = S.weather; }
  } catch (e) { /* ignore */ }
}

let S = createState(params.get('mode') === 'free' ? 'free' : 'season');
try { S.records = loadRecords(); } catch (e) { /* records are optional */ }
{
  const rng = makeRng(seed).next;
  S.forecast = rollWeather(S, rng);
  genOrders(S, 2, rng);
}
let frozen = false;
let selftestResult = null;

const shotName = params.get('shot');
if (!shotName) {
  // Real boot: open the title over the same lush demo garden as the ?shot=start fixture.
  if (shotsMod && shotsMod.applyShot) { try { shotsMod.applyShot(S, 'start'); } catch (e) { /* keep default title state */ } }
  S._t = undefined; // live clock drives title animation (worldRenderer prefers S._t when set)
}
if (shotName) {
  S.screen = shotName === 'start' ? 'title' : (shotName === 'journal' ? 'journal' : (shotName === 'end' ? 'results' : 'garden'));
  if (shotsMod && shotsMod.applyShot) { try { shotsMod.applyShot(S, shotName); } catch (e) { /* keep default shot state */ } }
  if (shotName === 'end') { S.ended = true; S.screen = 'results'; }
  frozen = true;
}
if (params.get('selftest') === '1') {
  if (selftestMod && selftestMod.runSelftest) { try { selftestResult = selftestMod.runSelftest(S); } catch (e) { selftestResult = { pass: 0, fail: 1, lines: ['selftest threw: ' + e.message] }; } }
  else selftestResult = { pass: 0, fail: 0, lines: ['selftest module not present yet'] };
  S.screen = 'garden';
}

function fallbackDraw() {
  ctx.fillStyle = '#f6efd8'; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#33502f'; ctx.font = 'bold 44px sans-serif';
  ctx.fillText('SUNPATCH', 48, 70);
  ctx.font = '22px sans-serif'; ctx.fillStyle = '#444';
  ctx.fillText(`Day ${S.day} · Coins ${S.coins} · Energy ${S.energy}/${S.maxEnergy} · Weather ${S.weather} (next: ${S.forecast})`, 48, 110);
  ctx.fillText(`Screen: ${S.screen} · Tool: ${S.tool} · Seed: ${S.selectedSeed}`, 48, 140);
}
function draw() {
  syncAmbienceWeather();
  try {
    if (selftestResult) {
      ctx.fillStyle = '#1d2b1f'; ctx.fillRect(0, 0, 1280, 800);
      ctx.fillStyle = '#eaffea'; ctx.font = '20px monospace';
      ctx.fillText(`SELFTEST pass=${selftestResult.pass} fail=${selftestResult.fail}`, 40, 50);
      (selftestResult.lines || []).slice(0, 32).forEach((ln, i) => ctx.fillText(String(ln).slice(0, 110), 40, 84 + i * 24));
      return;
    }
    if (S.screen === 'title' && titleMod && titleMod.drawTitle) return titleMod.drawTitle(ctx, S);
    if (S.screen === 'journal' && journalMod && journalMod.drawJournal) return journalMod.drawJournal(ctx, S);
    if (S.screen === 'almanac' && almanacMod && almanacMod.drawAlmanac) return almanacMod.drawAlmanac(ctx, S);
    if (S.screen === 'results' && resultsMod && resultsMod.drawResults) return resultsMod.drawResults(ctx, S);
    if (S.screen === 'help' && helpMod && helpMod.drawHelp) return helpMod.drawHelp(ctx, S);
    if (worldMod && worldMod.drawWorld) worldMod.drawWorld(ctx, S); else fallbackDraw();
    if (hudMod && hudMod.drawHud) hudMod.drawHud(ctx, S);
    if (S.screen === 'help' && helpMod && helpMod.drawHelp) helpMod.drawHelp(ctx, S);
  } catch (e) { fallbackDraw(); ctx.fillStyle = '#a33'; ctx.font = '16px sans-serif'; ctx.fillText('render note: ' + e.message, 48, 780); }
}

function openOverlay(target) {
  if (target !== S.screen) S._prevScreen = S.screen;
  S.screen = target;
}
function goBack() {
  if (S.screen === 'journal' || S.screen === 'almanac' || S.screen === 'help') S.screen = S._prevScreen === 'title' ? 'title' : 'garden';
  else if (S.screen === 'garden') S.screen = 'title';
}
function handleAction(act) {
  if (!act) return;
  if (typeof act === 'string') act = { type: act };
  const t = act.type || act.action;
  if (t === 'sleep') sleep(S);
  else if (t === 'journal') openOverlay('journal');
  else if (t === 'almanac') openOverlay('almanac');
  else if (t === 'help') openOverlay('help');
  else if (t === 'back') goBack();
  else if (t === 'tool' && act.tool) S.tool = act.tool;
  else if (t === 'seed' && (act.id || act.seed)) { S.selectedSeed = act.id || act.seed; S.tool = 'seed'; }
  else if (t === 'sellAll') sellAll(S);
  else if (t === 'fulfil' && typeof act.idx === 'number') fulfilOrder(S, act.idx);
  else if (t === 'buyUpgrade' && act.id) buyUpgrade(S, act.id);
  else if (t === 'buyFertilizer') buyFertilizer(S);
  else if (t === 'buySeed' && act.id) { buySeed(S, act.id); S.selectedSeed = act.id; S.tool = 'seed'; }
  else if (t === 'start' || t === 'play') { S.screen = 'garden'; if (act.mode) { S = createState(act.mode); try { S.records = loadRecords(); } catch (e) { /* optional */ } const r = makeRng(seed).next; S.forecast = rollWeather(S, r); genOrders(S, 2, r); S.screen = 'garden'; } }
  else if (t === 'plot' && typeof (act.idx ?? act.index) === 'number') doPlotAction(S, act.idx ?? act.index);
  // Other action types (buy/sell/fulfil/shop) are applied by hudClick itself or handled in integration.
  if (act.screen) {
    if (act.screen === 'help' || act.screen === 'journal' || act.screen === 'almanac') openOverlay(act.screen);
    else S.screen = act.screen;
  }
}

canvas.addEventListener('click', (evt) => {
  if (frozen && !shotName) return;
  ensureAmbience();
  try { emit('sfx:click', {}); } catch (e) { /* ignore */ }
  const { x, y } = canvasPoint(canvas, evt);
  if (S.screen === 'help') {
    if (helpMod && helpMod.helpClick) { const a = helpMod.helpClick(S, x, y); if (a) { handleAction(a); } }
    return; // swallow every other click on the help screen — never act on plots behind the overlay
  }
  if (S.screen === 'title') {
    if (titleMod && titleMod.titleClick) { const a = titleMod.titleClick(S, x, y); if (a) { handleAction(a); return; } }
    return; // a click that misses every title button stays on the title screen
  }
  if (S.screen === 'results' && resultsMod && resultsMod.resultsClick) {
    const a = resultsMod.resultsClick(S, x, y);
    if (a) { handleAction(a); return; }
  }
  if (S.screen !== 'garden' && S.screen !== 'help') {
    // Back button areas on sub-screens: top-left zone and the drawn Back button (bottom-left).
    if (x < 170 && y < 80) { goBack(); return; }
    if (x >= 40 && x < 180 && y >= 720 && y < 764) { goBack(); return; }
    return;
  }
  if (hudMod && hudMod.hudClick) {
    const a = hudMod.hudClick(S, x, y);
    if (a) { handleAction(a); return; }
  }
  const idx = plotIndexAt(x, y);
  if (idx >= 0) doPlotAction(S, idx);
});

window.addEventListener('keydown', (e) => {
  const k = e.key;
  if (k === '1') S.tool = 'seed';
  else if (k === '2') S.tool = 'can';
  else if (k === '3') S.tool = 'hands';
  else if (k === '4') S.tool = 'spray';
  else if (k === '5') S.tool = 'fert';
  else if (k === 'n' || k === 'N') { if (S.screen === 'garden') sleep(S); }
  else if (k === 'j' || k === 'J') { if (S.screen === 'garden') openOverlay('journal'); }
  else if (k === 'a' || k === 'A') { if (S.screen === 'garden') openOverlay('almanac'); }
  else if (k === 'h' || k === 'H') { if (S.screen === 'help') goBack(); else openOverlay('help'); }
  else if (k === 'Escape') goBack();
});

const loop = createLoop(() => { draw(); });
if (!frozen) loop.start(); else draw();
window.__SUNPATCH__ = { get state() { return S; }, sleep, doPlotAction };
