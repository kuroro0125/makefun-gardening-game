// almanacScreen.js — Role: Almanac grid of all 18 crops with stats and discovered marks.
import { PAL } from '../render/palette.js';
import { CROPS } from '../data/crops.js';
import { drawCropEx } from '../render/cropArt.js';
export const BACK_RECT={x:40,y:720,w:140,h:44};
export function drawAlmanac(ctx,S){
  ctx.save(); ctx.fillStyle=PAL.parchment; ctx.fillRect(0,0,1280,800); ctx.fillStyle=PAL.ink; ctx.font='bold 34px sans-serif'; ctx.textAlign='left'; ctx.fillText('🌿 Crop Almanac — every crop in SUNPATCH',48,56);
  const list=CROPS||[]; list.forEach((c,i)=>{ const col=i%6,row=Math.floor(i/6); const x=48+col*200,y=84+row*200; ctx.fillStyle='#fffaf0'; ctx.beginPath(); ctx.roundRect(x,y,184,184,12); ctx.fill(); ctx.strokeStyle='#c9a86a'; ctx.stroke();
    const fake={...c}; drawCropEx(ctx,fake,4,x+52,y+8,80,80,1,100);
    ctx.fillStyle=PAL.ink; ctx.font='bold 15px sans-serif'; ctx.textAlign='center'; ctx.fillText(c.name,x+92,y+108);
    ctx.font='12px sans-serif'; ctx.fillText(`⏱ ${c.growDays}d  💧 ${c.water}  ${c.season}`,x+92,y+128); ctx.fillText(`Sell 🪙${c.sellPrice}  •  ${c.shape}`,x+92,y+148);
    const found=S.ledger&&S.ledger[c.id]||S.harvestInv&&S.harvestInv[c.id]||(S.stats&&S.stats.harvested&&false); ctx.fillStyle=found?'#2a7a35':'#999'; ctx.font='bold 11px sans-serif'; ctx.fillText(found?'✓ Harvested':'— not yet harvested',x+92,y+168); ctx.textAlign='left';
  });
  ctx.fillStyle=PAL.leaf; ctx.beginPath(); ctx.roundRect(BACK_RECT.x,BACK_RECT.y,BACK_RECT.w,BACK_RECT.h,10); ctx.fill(); ctx.fillStyle='#fff'; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.fillText('← Back',BACK_RECT.x+70,BACK_RECT.y+28); ctx.restore();
}
export function almanacClick(S,x,y){ if(x>=40&&x<180&&y>=720&&y<764) return {type:'screen',screen:'garden'}; return null; }
export default drawAlmanac;
