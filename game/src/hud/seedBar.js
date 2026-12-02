// seedBar.js — Role: bottom-left tool buttons + seed inventory chips.
import { PAL } from '../render/palette.js';
import { CROPS, CROP } from '../data/crops.js';
export const TOOL_BTNS=[{tool:'can',label:'💧 Can',x:16,w:64},{tool:'hands',label:'✋ Hands',x:84,w:64},{tool:'spray',label:'🧴 Spray',x:152,w:64},{tool:'fert',label:'🧪 Fert',x:220,w:64},{tool:'seed',label:'🌱 Seed',x:288,w:64}];
export function seedChipRects(S){ const rects=[]; const list=(typeof CROPS!=='undefined'&&CROPS.length)?CROPS:Object.values(CROP||{}); let x=364; for(const c of list){ if(x>736) break; const n=S&&S.seeds? (S.seeds[c.id]||0):0; if(n<=0 && S&&S.screen==='garden') { /* still show owned only in play to save space, but show if selected */ if(S.selectedSeed!==c.id) continue; } rects.push({id:c.id,x,y:752,w:60,h:36}); x+=62; } return rects; }
export function drawSeedBar(ctx,S){
  ctx.save(); ctx.fillStyle='rgba(59,42,26,0.92)'; ctx.fillRect(0,706,1280,94);
  ctx.fillStyle='#fff'; ctx.font='bold 11px sans-serif'; ctx.textAlign='left'; ctx.fillText('TOOLS',16,722); ctx.fillText('SEEDS',364,722);
  for(const b of TOOL_BTNS){ const sel=S.tool===b.tool; ctx.fillStyle=sel?'#ffd93d':'#fffaf0'; ctx.beginPath(); ctx.roundRect(b.x,728,b.w||64,36,8); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 12px sans-serif'; ctx.textAlign='center'; ctx.fillText(b.label,b.x+(b.w||64)/2,750); }
  ctx.fillStyle='#e8d5a3'; ctx.font='11px sans-serif'; ctx.textAlign='left'; ctx.fillText(`Fertilizer: ${S.fertilizer||0}`,16,786);
  for(const r of seedChipRects(S)){ const c=CROP[r.id]; const sel=S.selectedSeed===r.id; ctx.fillStyle=sel?'#a8e070':'#fffaf0'; ctx.beginPath(); ctx.roundRect(r.x,r.y,r.w,r.h,8); ctx.fill(); ctx.fillStyle=c?c.color:'#999'; ctx.beginPath(); ctx.arc(r.x+14,r.y+18,7,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 11px sans-serif'; ctx.textAlign='left'; ctx.fillText(`${c?c.name.slice(0,4):r.id} ×${S.seeds?S.seeds[r.id]||0:0}`,r.x+24,r.y+22); }
  if(!seedChipRects(S).length){ ctx.fillStyle='#ccc'; ctx.font='12px sans-serif'; ctx.fillText('(no seeds — buy in shop / start)',364,760); }
  ctx.restore();
}
export default drawSeedBar;
