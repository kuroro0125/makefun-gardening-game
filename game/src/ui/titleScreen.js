// titleScreen.js — Role: title screen over LIVE demo garden, big title, mode buttons, scope line.
import { drawWorld } from '../render/worldRenderer.js';
import { CROPS } from '../data/crops.js';
export const TITLE_BTNS=[{mode:'season',label:'🌸 New Season (14 days)',x:440,y:470,w:400,h:52},{mode:'free',label:'🌻 Free Garden (endless)',x:440,y:532,w:400,h:52},{screen:'help',label:'❓ How to Play',x:440,y:594,w:400,h:44}];
export function drawTitle(ctx,S){
  drawWorld(ctx,S);
  ctx.save(); ctx.fillStyle='rgba(255,250,230,0.74)'; ctx.beginPath(); ctx.roundRect(340,150,600,300,24); ctx.fill();
  ctx.fillStyle='#2a7a35'; ctx.font='bold 72px sans-serif'; ctx.textAlign='center'; ctx.fillText('SUNPATCH',640,250);
  ctx.fillStyle='#3b2a1a'; ctx.font='22px sans-serif'; ctx.fillText('a little garden, grown day by day',640,290);
  ctx.font='15px sans-serif'; ctx.fillStyle='#6b5540'; ctx.fillText('Plant • Water • Tend • Harvest — through spring showers & summer sun',640,330);
  ctx.fillText('Your gardener is already out there, watering can in hand ↓',640,365);
  for(const b of TITLE_BTNS){ ctx.fillStyle=b.screen?'#fffaf0':'#7ec850'; ctx.beginPath(); ctx.roundRect(b.x,b.y,b.w,b.h,12); ctx.fill(); ctx.strokeStyle='#3b2a1a'; ctx.stroke(); ctx.fillStyle='#3b2a1a'; ctx.font='bold 20px sans-serif'; ctx.fillText(b.label,b.x+b.w/2,b.y+b.h/2+7); }
  const n=(CROPS&&CROPS.length)||18; ctx.fillStyle='#3b2a1a'; ctx.font='bold 14px sans-serif'; ctx.fillText(`${n} crops · 14 days · 2 seasons · 12 orders · 6 upgrades · 4 pests · 8 weathers`,640,690);
  ctx.font='12px sans-serif'; ctx.fillStyle='#fff'; ctx.fillText('Made with vanilla JS + Canvas — no images, all drawn & sounded in code',640,720);
  ctx.restore();
}
export function titleClick(S,x,y){ for(const b of TITLE_BTNS){ if(x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h){ if(b.screen) return {type:'screen',screen:b.screen}; return {type:'start',mode:b.mode}; } } return null; }
export default drawTitle;
