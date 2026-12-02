// orderCard.js — Role: right panel orders with have/need, reward, days left, Fulfil buttons.
import { CROP } from '../data/crops.js';
export function orderRects(S){ return (S.orders||[]).map((o,i)=>({idx:i, fulfil:{x:1110,y:178+i*92,w:130,h:24}, card:{x:906,y:112+i*92,w:340,h:84}})); }
export function canFulfil(S,o){ if(!o||!o.wants) return false; return Object.entries(o.wants).every(([id,n])=>((S.harvestInv&&S.harvestInv[id])||0)>=n); }
export function drawOrderCard(ctx,S){
  ctx.save(); ctx.fillStyle='rgba(253,243,216,0.97)'; ctx.beginPath(); ctx.roundRect(896,106,360,300,10); ctx.fill(); ctx.strokeStyle='#c9a86a'; ctx.stroke();
  ctx.fillStyle='#3b2a1a'; ctx.font='bold 16px sans-serif'; ctx.textAlign='left'; ctx.fillText('📋 Orders',912,132);
  const orders=S.orders||[]; if(!orders.length){ ctx.font='13px sans-serif'; ctx.fillText('No orders today — check tomorrow!',912,160); }
  orders.slice(0,3).forEach((o,i)=>{ const y=146+i*92; ctx.fillStyle='#fffaf0'; ctx.beginPath(); ctx.roundRect(906,y,340,84,8); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 12px sans-serif';
    const wants=Object.entries(o.wants||{}).map(([id,n])=>{ const c=CROP&&CROP[id]; const have=(S.harvestInv&&S.harvestInv[id])||0; return `${c?c.name:id} ${have}/${n}`; }).join('  ');
    ctx.fillText(wants||'—',912,y+20); ctx.font='12px sans-serif'; ctx.fillText(`Reward 🪙${o.reward||0}  •  ${o.daysLeft} day${o.daysLeft===1?'':'s'} left`,912,y+40);
    const ok=canFulfil(S,o); ctx.fillStyle=ok?'#7ec850':'#ccc'; ctx.beginPath(); ctx.roundRect(1110,y+52,130,24,6); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText(ok?'✓ Fulfil':'Fulfil (need more)',1175,y+68); ctx.textAlign='left';
  });
  ctx.restore();
}
export default drawOrderCard;
