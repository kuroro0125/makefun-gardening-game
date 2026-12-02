// hud.js — Role: drawHud composing all HUD + Sleep/Journal/Almanac/Help; hudClick & hudPlotAt routing.
import { drawTopBar } from './topBar.js';
import { drawSeedBar, TOOL_BTNS, seedChipRects } from './seedBar.js';
import { drawInventoryBar, SELL_RECT } from './inventoryBar.js';
import { drawOrderCard, orderRects, canFulfil } from './orderCard.js';
import { drawShopPanel, shopRects } from './shopPanel.js';
import { drawToasts } from './toastLog.js';
export const SLEEP_RECT={x:1040,y:66,w:216,h:36};
export const NAV_BTNS=[{screen:'journal',label:'📖 Journal',x:896,y:66,w:68,h:36},{screen:'almanac',label:'🌿 Almanac',x:968,y:66,w:68,h:36}];
export function hudPlotAt(x,y){ if(x<40||x>=880||y<150||y>=696) return -1; const col=Math.floor((x-40)/105), row=Math.floor((y-150)/91); if(col<0||col>7||row<0||row>5) return -1; return row*8+col; }
function inR(x,y,r){ return x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h; }
export function drawHud(ctx,S){
  if(S.screen==='garden'||S.screen==='title'){ /* top+bottom always in play */ }
  drawTopBar(ctx,S); drawOrderCard(ctx,S); drawShopPanel(ctx,S); drawSeedBar(ctx,S); drawInventoryBar(ctx,S);
  // nav + sleep in strip under top bar (y66)
  ctx.save();
  for(const b of NAV_BTNS){ ctx.fillStyle='#fffaf0'; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,8); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillText(b.label,b.x+b.w/2,b.y+22); }
  ctx.fillStyle='#fffaf0'; ctx.beginPath(); ctx.roundRect(896+136,66,68,36,8); ctx.fill(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillText('❓ Help',896+136+34,88);
  ctx.fillStyle='#3a4a8a'; ctx.beginPath(); ctx.roundRect(SLEEP_RECT.x,SLEEP_RECT.y,SLEEP_RECT.w,SLEEP_RECT.h,8); ctx.fill(); ctx.fillStyle='#fff'; ctx.font='bold 14px sans-serif'; ctx.fillText('🌙 Sleep →',SLEEP_RECT.x+SLEEP_RECT.w/2,SLEEP_RECT.y+23);
  ctx.restore();
  drawToasts(ctx,S);
}
export function hudClick(S,x,y){
  if(inR(x,y,SLEEP_RECT)) return {type:'sleep'};
  for(const b of NAV_BTNS) if(inR(x,y,b)) return {type:'screen',screen:b.screen};
  if(x>=1032&&x<1100&&y>=66&&y<102) return {type:'screen',screen:'help'};
  for(const b of TOOL_BTNS) if(inR(x,y,{x:b.x,y:728,w:72,h:36})) return {type:'tool',tool:b.tool};
  for(const r of seedChipRects(S)) if(inR(x,y,r)) return {type:'seed',id:r.id};
  if(inR(x,y,SELL_RECT)) return {type:'sellAll'};
  for(const o of orderRects(S)) if(inR(x,y,o.fulfil)) return {type:'fulfil',idx:o.idx};
  for(const r of shopRects(S)){ if(inR(x,y,r)){ if(r.id==='__fertilizer') return {type:'buyFertilizer'}; if(r.id.startsWith('seed:')) return {type:'buySeed',id:r.id.slice(5)}; return {type:'buyUpgrade',id:r.id}; } }
  const idx=hudPlotAt(x,y); if(idx>=0) return {type:'plot',idx};
  return null;
}
export default drawHud;
