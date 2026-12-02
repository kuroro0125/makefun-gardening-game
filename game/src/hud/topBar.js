// topBar.js — Role: top bar: coins, energy pips, day/season, weather + forecast; includes calendar strip.
import { PAL } from '../render/palette.js';
import { drawCalendarStrip } from './calendarStrip.js';
import { WEATHERS } from '../data/weatherTable.js';
import { seasonForDay } from '../sim/state.js';
function wLabel(id){ try{ const w=WEATHERS&&WEATHERS[id]; return w?`${w.icon||w.emoji||'☀'} ${w.name||id}`:String(id||'Sunny'); }catch(e){ return String(id||'Sunny'); } }
export function drawTopBar(ctx,S){
  ctx.save(); ctx.fillStyle='#3b2a1a'; ctx.fillRect(0,0,1280,64); ctx.fillStyle=PAL.parchment; ctx.fillRect(0,64,1280,2);
  ctx.fillStyle=PAL.coin; ctx.font='bold 20px sans-serif'; ctx.textAlign='left'; ctx.fillText(`🪙 ${S.coins||0}`,16,40);
  const seasonName=seasonForDay(S.day||1,S.mode)==='spring'?'🌸 Spring':'☀️ Summer';
  ctx.fillStyle='#fff'; ctx.font='bold 16px sans-serif'; ctx.fillText(S.mode==='free'?`Day ${S.day||1} · Free Garden  •  ${seasonName}`:`Day ${S.day||1} / 14  •  ${seasonName}`,170,40);
  // energy pips
  ctx.fillStyle='#fff'; ctx.font='12px sans-serif'; ctx.fillText('Energy',430,24);
  const max=S.maxEnergy||10, en=S.energy||0; for(let i=0;i<max;i++){ ctx.fillStyle=i<en?PAL.energy:'#555'; ctx.beginPath(); ctx.arc(438+i*16,44,6,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle='#ffe9a0'; ctx.font='bold 14px sans-serif'; ctx.textAlign='right'; ctx.fillText(`Now: ${wLabel(S.weather)}   Tomorrow: ${wLabel(S.forecast)}`,1264,40);
  ctx.restore();
  drawCalendarStrip(ctx,S);
}
export default drawTopBar;
