// sky.js — Role: drawSky gradient by season phase + weather, sun and clouds.
import { PAL, seasonOf } from './palette.js';
export function drawSky(ctx,S,W=1280,H=800){
  const wthr=(S&&S.weather)||'sunny'; const season=seasonOf(S);
  let top=PAL.skyDay, bot='#e8f7ff';
  if(wthr==='rain'||wthr==='downpour'||wthr==='Rain'){ top=PAL.skyRain; bot='#aebfd0'; }
  else if(wthr==='frost'||wthr==='Frost'){ top=PAL.skyFrost; bot='#ffffff'; }
  else if(wthr==='golden'||(wthr==='sunny'&&S&&S.day>=12)){ top='#ffd98a'; bot='#fff3c4'; }
  else if(season==='summer'){ top='#6ec6ff'; bot='#e0f7d0'; }
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,top); g.addColorStop(0.35,bot); g.addColorStop(1,PAL.grass);
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  // sun
  if(wthr!=='rain'&&wthr!=='downpour'){
    ctx.save(); ctx.globalAlpha=wthr==='cloudy'?0.45:0.95; ctx.fillStyle='#ffdf4d'; ctx.beginPath(); ctx.arc(1120,72,34,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#fff3a0'; ctx.beginPath(); ctx.arc(1120,72,24,0,Math.PI*2); ctx.fill(); ctx.restore();
  }
  // clouds
  ctx.fillStyle=wthr==='rain'?'rgba(90,100,115,0.85)':'rgba(255,255,255,0.9)';
  const t=(S&&typeof S._t==='number')?S._t:performance.now()/1000; const off=(t*6)%160;
  for(let i=0;i<5;i++){ const cx=120+i*260-off*0.3, cy=38+(i%2)*26; ctx.beginPath(); ctx.ellipse(cx,cy,52,18,0,0,Math.PI*2); ctx.ellipse(cx+30,cy+4,38,14,0,0,Math.PI*2); ctx.ellipse(cx-32,cy+5,34,13,0,0,Math.PI*2); ctx.fill(); }
  // distant hills
  ctx.fillStyle='rgba(90,160,80,0.35)'; ctx.beginPath(); ctx.moveTo(0,150); ctx.quadraticCurveTo(320,90,640,140); ctx.quadraticCurveTo(960,90,1280,145); ctx.lineTo(1280,170); ctx.lineTo(0,170); ctx.fill();
}
export default drawSky;
