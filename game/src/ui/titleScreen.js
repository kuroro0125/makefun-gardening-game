// titleScreen.js — Role: title screen over LIVE demo garden, big title, mode buttons, scope line.
import { drawWorld } from '../render/worldRenderer.js';
import { CROPS } from '../data/crops.js';
export const TITLE_BTNS=[{mode:'season',label:'🌸 New Season (14 days)',x:124,y:470,w:400,h:52},{mode:'free',label:'🌻 Free Garden (endless)',x:124,y:532,w:400,h:52},{screen:'help',label:'❓ How to Play',x:124,y:594,w:400,h:44}];
export function drawTitle(ctx,S){
  drawWorld(ctx,S);
  // Right-side flower meadow + farm sign, so the title frame is full (the play HUD normally fills this side).
  ctx.save();
  ctx.fillStyle='#79c25e'; ctx.beginPath(); ctx.ellipse(1090,810,260,190,0,Math.PI,0); ctx.fill();
  ctx.fillStyle='#8fd06f'; ctx.beginPath(); ctx.ellipse(1150,820,200,150,0,Math.PI,0); ctx.fill();
  const fl=['#ff8fb2','#ffd93d','#ffffff','#ff6b6b','#c39bff'];
  for(let i=0;i<42;i++){ const fx=916+((i*173)%340), fy=500+((i*229)%260); ctx.strokeStyle='#4a8f3c'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(fx,fy+8); ctx.lineTo(fx,fy); ctx.stroke(); ctx.fillStyle=fl[i%fl.length]; for(let p=0;p<5;p++){ const a=p/5*Math.PI*2; ctx.beginPath(); ctx.arc(fx+Math.cos(a)*4,fy+Math.sin(a)*4,3.4,0,Math.PI*2); ctx.fill(); } ctx.fillStyle='#ffb703'; ctx.beginPath(); ctx.arc(fx,fy,2.6,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle='#8a5a33'; ctx.fillRect(1036,392,10,74); ctx.fillRect(1150,392,10,74);
  ctx.fillStyle='#a06a3a'; ctx.beginPath(); ctx.roundRect(1000,352,196,48,8); ctx.fill(); ctx.strokeStyle='#6e4525'; ctx.lineWidth=3; ctx.stroke();
  ctx.fillStyle='#fff7d6'; ctx.font='bold 19px sans-serif'; ctx.textAlign='center'; ctx.fillText('🌻 SUNPATCH FARM',1098,382);
  ctx.restore();
  ctx.save(); ctx.fillStyle='rgba(255,250,230,0.74)'; ctx.beginPath(); ctx.roundRect(48,150,552,300,24); ctx.fill();
  ctx.fillStyle='#2a7a35'; ctx.font='bold 72px sans-serif'; ctx.textAlign='center'; ctx.fillText('SUNPATCH',324,250);
  ctx.fillStyle='#3b2a1a'; ctx.font='22px sans-serif'; ctx.fillText('a little garden, grown day by day',324,290);
  ctx.font='15px sans-serif'; ctx.fillStyle='#6b5540'; ctx.fillText('Plant • Water • Tend • Harvest — through spring showers & summer sun',324,330);
  ctx.fillText('Your gardener is already out there, watering can in hand →',324,365);
  for(const b of TITLE_BTNS){ ctx.fillStyle=b.screen?'#fffaf0':'#7ec850'; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,12); ctx.fill(); ctx.strokeStyle='#3b2a1a'; ctx.stroke(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 20px sans-serif'; ctx.fillText(b.label,b.x+b.w/2,b.y+b.h/2+7); }
  const n=(CROPS&&CROPS.length)||18; ctx.fillStyle='#3b2a1a'; ctx.font='bold 14px sans-serif'; ctx.fillText(`${n} crops · 14 days · 2 seasons · 12 orders · 6 upgrades · 4 pests · 8 weathers`,640,690);
  ctx.font='12px sans-serif'; ctx.fillStyle='#fff'; ctx.fillText('Made with vanilla JS + Canvas — no images, all drawn & sounded in code',640,720);
  ctx.restore();
}
export function titleClick(S,x,y){ for(const b of TITLE_BTNS){ if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h){ if(b.screen) return {type:'screen',screen:b.screen}; return {type:'start',mode:b.mode}; } } return null; }
export default drawTitle;
