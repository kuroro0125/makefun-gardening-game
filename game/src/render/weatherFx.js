// weatherFx.js — Role: weather particles: rain, sun rays, breeze leaves, frost sparkles.
export function drawWeatherFx(ctx,S,t=0){
  const w=(S&&S.weather)||'sunny'; ctx.save();
  if(w==='rain'||w==='downpour'||w==='Rain'){
    ctx.strokeStyle='rgba(120,180,255,0.65)'; ctx.lineWidth=w==='downpour'?2:1; const n=w==='downpour'?90:50;
    for(let i=0;i<n;i++){ const x=(i*97+t*420)%1280, y=(i*61+t*560)%800; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-4,y+16); ctx.stroke(); }
  } else if(w==='sunny'||w==='golden'){
    ctx.strokeStyle='rgba(255,220,80,0.28)'; ctx.lineWidth=4; for(let i=0;i<6;i++){ const a=i*0.5+t*0.05; ctx.beginPath(); ctx.moveTo(1120,72); ctx.lineTo(1120+Math.cos(a)*90,72+Math.sin(a)*90); ctx.stroke(); }
  } else if(w==='drywind'){
    // Dry wind: fast horizontal dust streaks plus leaves blown hard across the garden.
    ctx.strokeStyle='rgba(210,180,110,0.55)'; ctx.lineWidth=2; for(let i=0;i<22;i++){ const x=(i*113+t*620)%1380-50, y=140+((i*67)%560); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+34,y+3); ctx.stroke(); }
    ctx.fillStyle='rgba(150,180,80,0.85)'; for(let i=0;i<16;i++){ const x=(i*151+t*340)%1280, y=180+((i*73+t*40)%420); ctx.beginPath(); ctx.ellipse(x,y,7,4,t*3+i,0,Math.PI*2); ctx.fill(); }
  } else if(w==='breeze'||w==='windy'||w==='cloudy'){
    ctx.fillStyle='rgba(110,200,90,0.8)'; for(let i=0;i<10;i++){ const x=(i*151+t*60)%1280, y=180+((i*73+t*20)%420); ctx.beginPath(); ctx.ellipse(x,y,7,4,t+i,0,Math.PI*2); ctx.fill(); }
  } else if(w==='frost'){
    ctx.fillStyle='rgba(255,255,255,0.9)'; for(let i=0;i<30;i++){ const x=(i*83)%1280, y=(i*59+t*12)%800; ctx.fillRect(x,y,3,3); ctx.fillRect(x-2,y+1,7,1); }
  }
  ctx.restore();
}
export default drawWeatherFx;
