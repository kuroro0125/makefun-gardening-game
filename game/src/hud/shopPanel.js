// shopPanel.js — Role: right panel lower shop: upgrades as buy buttons + fertilizer buy + a buy-seeds grid (all 18 crops).
import { UPGRADES } from '../data/upgrades.js';
import { CROPS } from '../data/crops.js';
import { NUM } from '../data/numbers.js';
export function shopRects(S){ const rects=[]; const list=UPGRADES||[]; list.slice(0,6).forEach((u,i)=>{ rects.push({id:u.id, x:906, y:440+i*27, w:340, h:24}); }); rects.push({id:'__fertilizer', x:906, y:440+list.slice(0,6).length*27+2, w:340, h:24}); (CROPS||[]).forEach((c,i)=>{ const col=i%9, row=Math.floor(i/9); rects.push({id:'seed:'+c.id, x:906+col*38, y:650+row*26, w:34, h:22}); }); return rects; }
export function drawShopPanel(ctx,S){
  ctx.save(); ctx.fillStyle='rgba(253,243,216,0.97)'; ctx.beginPath(); ctx.roundRect(896,412,360,292,10); ctx.fill(); ctx.strokeStyle='#c9a86a'; ctx.stroke();
  ctx.fillStyle='#3b2a1a'; ctx.font='bold 15px sans-serif'; ctx.textAlign='left'; ctx.fillText('🛒 Shop — Upgrades',912,432);
  const list=UPGRADES||[]; const rects=shopRects(S);
  list.slice(0,6).forEach((u,i)=>{ const r=rects[i]; let owned=S.upgrades&&S.upgrades[u.id]; let lvl=typeof owned==='number'?owned: owned?1:0; let maxed=u.id!=='can2' ? !!owned : false; if(u.id==='can2'){ lvl=(S.upgrades&&S.upgrades.can)||1; owned=lvl>=2; maxed=lvl>=2; } ctx.fillStyle=maxed?'#d8e8c8': (S.coins>=(u.price||0)?'#fffaf0':'#eee'); ctx.beginPath(); ctx.roundRect(r.x,r.y,r.w,r.h,6); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='12px sans-serif'; ctx.fillText(`${u.name||u.id}  ${maxed?(u.id==='can2'?'Lv2 ✓ Owned':'✓ Owned'):owned?'Lv'+lvl:''}`,r.x+8,r.y+16); ctx.textAlign='right'; ctx.fillText(maxed?'—':`🪙${u.price||0}`,r.x+r.w-8,r.y+16); ctx.textAlign='left'; });
  const fr=rects[6]; if(fr){ ctx.fillStyle='#fffaf0'; ctx.beginPath(); ctx.roundRect(fr.x,fr.y,fr.w,fr.h,6); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='12px sans-serif'; ctx.fillText(`Fertilizer (have ${S.fertilizer||0})`,fr.x+8,fr.y+16); ctx.textAlign='right'; ctx.fillText(`🪙${NUM.fertilizerPrice} Buy`,fr.x+fr.w-8,fr.y+16); ctx.textAlign='left'; }
  ctx.fillStyle='#3b2a1a'; ctx.font='bold 13px sans-serif'; ctx.fillText('🌱 Buy Seeds — click a crop (price = seed cost)',912,642);
  (CROPS||[]).forEach((c,i)=>{ const r=rects[7+i]; if(!r) return; const afford=S.coins>=(c.seedCost||0); ctx.fillStyle=afford?'#fffaf0':'#e8e2d2'; ctx.beginPath(); ctx.roundRect(r.x,r.y,r.w,r.h,5); ctx.fill(); ctx.fillStyle=c.color||'#999'; ctx.beginPath(); ctx.arc(r.x+8,r.y+11,5,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 9px sans-serif'; ctx.textAlign='left'; ctx.fillText(c.name.slice(0,2),r.x+15,r.y+10); ctx.font='8px sans-serif'; ctx.fillText('🪙'+(c.seedCost||0),r.x+15,r.y+19); });
  ctx.restore();
}
export default drawShopPanel;
