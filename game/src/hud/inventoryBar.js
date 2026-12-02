// inventoryBar.js — Role: bottom-right harvest inventory chips + Sell All button with total.
import { CROP } from '../data/crops.js';
import { sellPriceFor } from '../sim/economy.js';
export const SELL_RECT={x:1130,y:752,w:134,h:36};
export function harvestTotal(S){ let total=0, count=0; if(S&&S.harvestInv) for(const [id,n] of Object.entries(S.harvestInv)){ const c=CROP&&CROP[id]; if(c) total+=sellPriceFor(S,c)*n; count+=n; } return {total,count}; }
export function drawInventoryBar(ctx,S){
  ctx.save(); ctx.fillStyle='#fff'; ctx.font='bold 11px sans-serif'; ctx.textAlign='left'; ctx.fillText('HARVEST',790,722);
  let x=790; const inv=S.harvestInv||{}; const entries=Object.entries(inv).filter(([,n])=>n>0);
  if(!entries.length){ ctx.fillStyle='#ccc'; ctx.font='12px sans-serif'; ctx.fillText('(nothing harvested yet)',790,760); }
  // Cap chips so nothing draws at x >= 1090 (clear of the Sell All button): whole chips only while they fit.
  const CHIP_LIMIT=1090; let shown=0;
  for(const [id,n] of entries){ if(x+78>CHIP_LIMIT) break; const c=CROP&&CROP[id]; ctx.fillStyle='#fffaf0'; ctx.beginPath(); ctx.roundRect(x,728,78,36,8); ctx.fill(); ctx.fillStyle=c?c.color:'#999'; ctx.beginPath(); ctx.arc(x+13,746,7,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 11px sans-serif'; ctx.fillText(`${c?c.name.slice(0,4):id} ×${n}`,x+23,750); x+=82; shown++; }
  const remaining=entries.length-shown;
  if(remaining>0 && x<CHIP_LIMIT){ const w=Math.min(54,CHIP_LIMIT-x); ctx.fillStyle='#efe6cf'; ctx.beginPath(); ctx.roundRect(x,728,w,36,8); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 9px sans-serif'; ctx.textAlign='center'; ctx.fillText(`+${remaining} more`,x+w/2,750); ctx.textAlign='left'; }
  const {total}=harvestTotal(S); ctx.fillStyle=total>0?'#ffd93d':'#888'; ctx.beginPath(); ctx.roundRect(SELL_RECT.x,SELL_RECT.y,SELL_RECT.w,SELL_RECT.h,8); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 12px sans-serif'; ctx.textAlign='center'; ctx.fillText(`Sell All  🪙${total}`,SELL_RECT.x+SELL_RECT.w/2,SELL_RECT.y+22);
  ctx.restore();
}
export default drawInventoryBar;
