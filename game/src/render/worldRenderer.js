// worldRenderer.js — Role: drawWorld composing sky+ground+crops+moisture+pests+gardener+weatherFx.
import { drawSky } from './sky.js';
import { drawGround, plotRect } from './ground.js';
import { drawCropEx } from './cropArt.js';
import { drawGardener } from './gardener.js';
import { drawWeatherFx } from './weatherFx.js';
import { CROP } from '../data/crops.js';
export function drawWorld(ctx,S){
  const t=(S&&S._t)||(typeof performance!=='undefined'?performance.now()/1000:0);
  drawSky(ctx,S,1280,800); drawGround(ctx,S);
  const plots=(S&&S.plots)||[];
  for(let i=0;i<plots.length;i++){
    const p=plots[i]; if(!p||!p.crop) continue; const r=plotRect(i); const crop=(typeof CROP!=='undefined'&&CROP[p.crop])||p._crop||{shape:'leafy',color:'#e74c3c',leaf:'#3fa34d'};
    drawCropEx(ctx,crop,p.stage||0,r.x+6,r.y+2,r.w-12,r.h-8,t,p.health==null?100:p.health);
    // moisture bar
    ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(r.x+10,r.y+r.h-10,r.w-20,4); ctx.fillStyle='#4aa3e8'; ctx.fillRect(r.x+10,r.y+r.h-10,(r.w-20)*Math.max(0,Math.min(100,p.moisture||0))/100,4);
    if(p.pest){ ctx.fillStyle='#8e44ad'; ctx.beginPath(); ctx.arc(r.x+r.w-16,r.y+14,9,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#fff'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText('🐛',r.x+r.w-16,r.y+18); ctx.font='9px sans-serif'; ctx.fillText('PEST',r.x+r.w-16,r.y+30); }
    if((p.health!=null&&p.health<=25)){ ctx.fillStyle='#7a4a1a'; ctx.font='bold 9px sans-serif'; ctx.textAlign='center'; ctx.fillText('WILTING',r.x+r.w/2,r.y+12); }
  }
  // gardener by beds, holding current tool — positioned visible in screenshots
  const gx = S&&S.screen==='title'? 700:760; drawGardener(ctx,S,gx,540,t);
  drawWeatherFx(ctx,S,t);
}
export default drawWorld;
