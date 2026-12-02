// journalScreen.js — Role: Garden Journal + Harvest Ledger, totals, wilt diagnosis (defensive reads).
import { PAL } from '../render/palette.js';
import { CROP } from '../data/crops.js';
export const BACK_RECT={x:40,y:720,w:140,h:44};
export function drawJournal(ctx,S){
  ctx.save(); ctx.fillStyle=PAL.parchment; ctx.fillRect(0,0,1280,800); ctx.fillStyle=PAL.ink; ctx.font='bold 36px sans-serif'; ctx.textAlign='left'; ctx.fillText('📖 Garden Journal & Harvest Ledger',48,60);
  ctx.font='18px sans-serif'; const entries=S.journal||[]; if(!entries.length) ctx.fillText('No entries yet — sleep to write your first day.',48,110);
  entries.slice(-12).forEach((e,i)=>{ ctx.fillText(`Day ${e.day}: ${e.text}`,48,110+i*28); });
  // ledger — top follows the journal entries actually shown, so no void opens under a short journal
  const shownCount=entries.slice(-12).length;
  const ly=Math.min(560,150+shownCount*28+26); ctx.font='bold 22px sans-serif'; ctx.fillText('Harvest Ledger',48,ly);
  ctx.font='15px sans-serif'; const ledger=S.ledger||null; let row=0;
  if(ledger&&typeof ledger==='object'){ for(const [id,n] of Object.entries(ledger)){ if(!n) continue; const c=CROP&&CROP[id]; ctx.fillText(`${c?c.name:id}: harvested ${n}  •  value 🪙${c?(c.sellPrice*n):0}`,48,ly+28+row*22); row++; } }
  if(!row){ const st=S.stats||{}; ctx.fillText(`Total harvested: ${st.harvested||0}  •  Planted: ${st.planted||0}  •  Watered: ${st.watered||0}`,48,ly+28); row=1; }
  const st=S.stats||{}; ctx.font='bold 16px sans-serif'; ctx.fillText(`Totals — Score ${st.score||0} • Coins earned 🪙${st.coinsEarned||0} (stall 🪙${st.salesCoins||0} + orders 🪙${st.orderCoins||0}) • Orders done ${st.ordersDone||0} • Sold ${st.sold||0} • Wilted ${st.wilted||0} • Pest losses ${st.pestLoss||0}`,48,ly+62+row*22);
  // diagnosis
  const dy=ly+94+row*22; ctx.fillStyle='#fff3d6'; ctx.fillRect(48,dy,1184,68); ctx.fillStyle=PAL.ink; ctx.font='bold 16px sans-serif'; ctx.fillText('🔍 Why did it wilt?',64,dy+22); ctx.font='14px sans-serif';
  const causes=S.wiltCauses||[]; if(causes.length) causes.slice(-2).forEach((c,i)=>ctx.fillText('• '+(typeof c==='string'?c:(c.text||JSON.stringify(c))),64,dy+40+i*14)); else ctx.fillText('No wilts recorded — keep soil moist, watch pests, and harvest on time.',64,dy+42);
  ctx.fillStyle=PAL.leaf; ctx.beginPath(); ctx.roundRect(BACK_RECT.x,BACK_RECT.y,BACK_RECT.w,BACK_RECT.h,10); ctx.fill(); ctx.fillStyle='#fff'; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.fillText('← Back',BACK_RECT.x+70,BACK_RECT.y+28); ctx.restore();
}
export function journalClick(S,x,y){ if(x>=BACK_RECT.x&&x<BACK_RECT.x+BACK_RECT.w&&y>=BACK_RECT.y&&y<BACK_RECT.y+BACK_RECT.h) return {type:'screen',screen:'garden'}; return null; }
export default drawJournal;
