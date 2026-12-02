// resultsScreen.js — Role: Season Festival results with score bars, total, best record, bunting.
import { PAL } from '../render/palette.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
export function computeScore(S){ const st=S.stats||{}; const harvest=(st.coinsEarned||0); const orders=(st.ordersDone||0)*120; const coins=S.coins||0; const planted=(S.plots||[]).filter(p=>p&&p.crop).length; const fullness=Math.round(planted/48*200); const total=harvest+orders+coins+fullness; return {harvest,orders,coins,fullness,total,bars:[['Harvest value',harvest,1500],['Orders',orders,1200],['Coins left',coins,800],['Garden fullness',fullness,200]]}; }
export const RESULTS_BTNS=[{label:'🌱 Play Again',x:440,y:690,w:190,h:44,act:{type:'start',mode:'season'}},{label:'Title',x:650,y:690,w:190,h:44,act:{type:'screen',screen:'title'}}];
export function resultsClick(S,x,y){ for(const b of RESULTS_BTNS){ if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h) return {...b.act}; } return null; }
export function drawResults(ctx,S){
  ctx.save(); ctx.fillStyle='#fff7d6'; ctx.fillRect(0,0,1280,800);
  // bunting
  for(let i=0;i<16;i++){ ctx.fillStyle=['#e74c3c','#f5c542','#7ec850','#4aa3e8'][i%4]; ctx.beginPath(); ctx.moveTo(i*80,0); ctx.lineTo(i*80+80,0); ctx.lineTo(i*80+40,36); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle=PAL.ink; ctx.font='bold 44px sans-serif'; ctx.textAlign='center'; ctx.fillText('🎉 Season Festival — Results!',640,100);
  ctx.font='18px sans-serif'; ctx.fillText(`Day ${S.day||14} complete • Harvested ${(S.stats||{}).harvested||0} • Orders ${(S.stats||{}).ordersDone||0}`,640,136);
  const sc=computeScore(S); sc.bars.forEach(([label,val,max],i)=>{ const y=190+i*80; ctx.fillStyle=PAL.ink; ctx.font='bold 18px sans-serif'; ctx.textAlign='left'; ctx.fillText(label,240,y); ctx.fillStyle='#e8d5a3'; ctx.fillRect(240,y+10,800,28); ctx.fillStyle=PAL.leaf; ctx.fillRect(240,y+10,800*Math.min(1,val/Math.max(1,max)),28); ctx.fillStyle=PAL.ink; ctx.fillText(`${val} / ${max}`,1060,y+30); });
  ctx.font='bold 36px sans-serif'; ctx.textAlign='center'; ctx.fillText(`Total Score: ${sc.total}`,640,560);
  const best=S.records&&S.records.bestScore; ctx.font='16px sans-serif'; ctx.fillText(best?`Best record: ${best} ${sc.total>=best?'— NEW BEST! ★':''}`:'First season — this is your record to beat!',640,596);
  const unlocked=(ACHIEVEMENTS||[]).filter(a=>S.achievements&&S.achievements[a.id]);
  ctx.font='bold 15px sans-serif'; ctx.fillText(`Achievements unlocked: ${unlocked.length}/${(ACHIEVEMENTS||[]).length}`,640,620);
  if(unlocked.length){ ctx.font='12px sans-serif'; ctx.fillStyle='#6b5a3a'; ctx.fillText(unlocked.map(a=>'🏆 '+a.name).join('  •  '),640,640); ctx.fillStyle=PAL.ink; }
  ctx.font='18px sans-serif'; ctx.fillText('Thanks for growing with SUNPATCH 🌱',640,668);
  for(const b of RESULTS_BTNS){ ctx.fillStyle=b.act.type==='start'?'#7ec850':'#fffaf0'; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,10); ctx.fill(); ctx.strokeStyle='#3b2a1a'; ctx.stroke(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.fillText(b.label,b.x+b.w/2,b.y+b.h/2+6); }
  ctx.restore();
}
export default drawResults;
