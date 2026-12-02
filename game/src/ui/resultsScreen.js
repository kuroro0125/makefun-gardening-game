// resultsScreen.js — Role: Season Festival results with score bars, total, best record, bunting.
import { PAL } from '../render/palette.js';
export function computeScore(S){ const st=S.stats||{}; const harvest=(st.coinsEarned||0); const orders=(st.ordersDone||0)*120; const coins=S.coins||0; const planted=(S.plots||[]).filter(p=>p&&p.crop).length; const fullness=Math.round(planted/48*200); const total=harvest+orders+coins+fullness; return {harvest,orders,coins,fullness,total,bars:[['Harvest value',harvest,800],['Orders',orders,600],['Coins left',coins,500],['Garden fullness',fullness,200]]}; }
export function drawResults(ctx,S){
  ctx.save(); ctx.fillStyle='#fff7d6'; ctx.fillRect(0,0,1280,800);
  // bunting
  for(let i=0;i<16;i++){ ctx.fillStyle=['#e74c3c','#f5c542','#7ec850','#4aa3e8'][i%4]; ctx.beginPath(); ctx.moveTo(i*80,0); ctx.lineTo(i*80+80,0); ctx.lineTo(i*80+40,36); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle=PAL.ink; ctx.font='bold 44px sans-serif'; ctx.textAlign='center'; ctx.fillText('🎉 Season Festival — Results!',640,100);
  ctx.font='18px sans-serif'; ctx.fillText(`Day ${S.day||14} complete • Harvested ${(S.stats||{}).harvested||0} • Orders ${(S.stats||{}).ordersDone||0}`,640,136);
  const sc=computeScore(S); sc.bars.forEach(([label,val,max],i)=>{ const y=190+i*80; ctx.fillStyle=PAL.ink; ctx.font='bold 18px sans-serif'; ctx.textAlign='left'; ctx.fillText(label,240,y); ctx.fillStyle='#e8d5a3'; ctx.fillRect(240,y+10,800,28); ctx.fillStyle=PAL.leaf; ctx.fillRect(240,y+10,800*Math.min(1,val/Math.max(1,max)),28); ctx.fillStyle=PAL.ink; ctx.fillText(`${val}`,1060,y+30); });
  ctx.font='bold 36px sans-serif'; ctx.textAlign='center'; ctx.fillText(`Total Score: ${sc.total}`,640,560);
  const best=S.records&&S.records.bestScore; ctx.font='16px sans-serif'; ctx.fillText(best?`Best record: ${best} ${sc.total>=best?'— NEW BEST! ★':''}`:'First season — this is your record to beat!',640,596);
  ctx.font='18px sans-serif'; ctx.fillText('Press “Play again” / New Season on the title screen to grow again 🌱',640,650);
  ctx.restore();
}
export default drawResults;
