// ground.js — Role: garden backdrop: grass, 48 soil beds, fence, path, cottage, compost & scarecrow.
import { PAL } from './palette.js';
export const PLOT_X=40, PLOT_Y=150, COLS=8, ROWS=6, CELL_W=105, CELL_H=91;
export function plotRect(i){ const c=i%COLS, r=Math.floor(i/COLS); return {x:PLOT_X+c*CELL_W, y:PLOT_Y+r*CELL_H, w:CELL_W, h:CELL_H, col:c, row:r}; }
export function drawGround(ctx,S){
  ctx.fillStyle=PAL.grass; ctx.fillRect(0,130,896,576);
  // grass texture dots
  ctx.fillStyle=PAL.grassLight; for(let i=0;i<60;i++){ const x=(i*137)%880+8, y=140+(i*89)%540; ctx.fillRect(x,y,8,2); }
  // path down middle / bottom
  ctx.fillStyle=PAL.path; ctx.fillRect(0,690,896,16); ctx.fillRect(430,140,36,560);
  // fence top
  ctx.fillStyle=PAL.fence; ctx.fillRect(20,132,860,8); for(let x=28;x<880;x+=36){ ctx.fillRect(x,118,8,28); }
  // cottage corner top-left behind fence (drawn small at top edge)
  ctx.fillStyle=PAL.cottage; ctx.fillRect(8,84,110,52); ctx.fillStyle=PAL.roof; ctx.beginPath(); ctx.moveTo(0,88); ctx.lineTo(63,58); ctx.lineTo(126,88); ctx.closePath(); ctx.fill(); ctx.fillStyle=PAL.window; ctx.fillRect(42,102,28,22); ctx.strokeStyle=PAL.woodDark; ctx.strokeRect(42,102,28,22);
  // beds
  const unlocked = (S&&S.upgrades&&S.upgrades.extraBeds) ? 48 : 32;
  let firstLocked=true;
  for(let i=0;i<48;i++){
    const r=plotRect(i); const plot=S&&S.plots?S.plots[i]:null;
    // Base garden = plots 0-31; the one-time New Beds upgrade unlocks plots 32-47 (matches sim/state.js isPlotLocked).
    const isLocked = i>=unlocked && !(plot&&plot.crop);
    if(isLocked){ ctx.fillStyle='#6fb84a'; ctx.fillRect(r.x+4,r.y+4,r.w-8,r.h-8); ctx.fillStyle=PAL.wood; ctx.fillRect(r.x+34,r.y+30,36,20); ctx.fillStyle=PAL.cream; ctx.font='10px sans-serif'; ctx.textAlign='center'; ctx.fillText('LOCKED',r.x+r.w/2,r.y+44); if(firstLocked){ firstLocked=false; ctx.font='8px sans-serif'; ctx.fillText('New Beds 🪙120 in Shop',r.x+r.w/2,r.y+58); } continue; }
    const moist=plot? (plot.moisture||0):0; const dry=moist<30;
    ctx.fillStyle= moist>60?PAL.soilWet: moist>30?PAL.soilMid:PAL.soilDry; ctx.fillRect(r.x+4,r.y+4,r.w-8,r.h-8);
    ctx.strokeStyle=PAL.bedEdge; ctx.lineWidth=3; ctx.strokeRect(r.x+4,r.y+4,r.w-8,r.h-8);
    ctx.strokeStyle='rgba(0,0,0,0.15)'; ctx.lineWidth=1; for(let k=1;k<4;k++){ ctx.beginPath(); ctx.moveTo(r.x+8,r.y+8+k*20); ctx.lineTo(r.x+r.w-8,r.y+8+k*20); ctx.stroke(); }
    if(plot&&plot.fertilized){ ctx.fillStyle='rgba(120,80,20,0.35)'; ctx.fillRect(r.x+6,r.y+6,10,10); }
  }
  // compost bin
  if(S&&S.upgrades&&S.upgrades.compost){ ctx.fillStyle=PAL.woodDark; ctx.fillRect(810,640,64,48); ctx.fillStyle='#5a7a2a'; ctx.fillRect(816,632,52,14); ctx.fillStyle=PAL.cream; ctx.font='10px sans-serif'; ctx.textAlign='center'; ctx.fillText('COMPOST',842,678); }
  // scarecrow — visible, grows with ownership level (base + hat + arms)
  if(S&&S.upgrades&&S.upgrades.scarecrow){ const x=862,y=210; ctx.strokeStyle=PAL.woodDark; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y+70); ctx.moveTo(x-26,y+22); ctx.lineTo(x+26,y+22); ctx.stroke(); ctx.fillStyle='#e8b84a'; ctx.beginPath(); ctx.arc(x,y-8,14,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#c0392b'; ctx.fillRect(x-20,y-24,40,8); ctx.fillRect(x-14,y-30,28,8); ctx.fillStyle='#3a6ea5'; ctx.fillRect(x-12,y+8,24,30); }
}
export default drawGround;
