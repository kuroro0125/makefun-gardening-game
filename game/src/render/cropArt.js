// cropArt.js — Role: drawCrop for every shape at stages 0..4, wilted droop, mature fruit glow.
import { PAL } from './palette.js';
export function drawCrop(ctx,crop,stage,x,y,w,h,t=0){
  if(!crop) return; const cx=x+w/2, base=y+h-8; const wilt=false;
  drawCropEx(ctx,crop,stage,x,y,w,h,t,100);
}
export function drawCropEx(ctx,crop,stage,x,y,w,h,t=0,health=100){
  if(!crop) return; const cx=x+w/2, base=y+h-10; const wilted=health<=25; const sway=Math.sin(t*1.4+cx*0.05)*(stage>=2?2:0);
  ctx.save(); if(wilted){ ctx.globalAlpha=0.9; }
  const leafCol=wilted?PAL.wilt:(crop.leaf||PAL.leaf); const fruitCol=crop.color||'#e74c3c';
  if(stage===0){ ctx.fillStyle=wilted?PAL.wilt:'#5d4020'; for(let i=0;i<5;i++){ ctx.beginPath(); ctx.ellipse(cx-16+i*8, base-4-(i%2)*3,3,2,0,0,Math.PI*2); ctx.fill(); } ctx.restore(); return; }
  if(stage===1){ ctx.strokeStyle=leafCol; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cx,base); ctx.quadraticCurveTo(cx+sway,base-14,cx+sway,base-20); ctx.stroke(); ctx.fillStyle=leafCol; ctx.beginPath(); ctx.ellipse(cx-6+sway,base-18,7,4,-0.6,0,Math.PI*2); ctx.ellipse(cx+6+sway,base-20,7,4,0.6,0,Math.PI*2); ctx.fill(); ctx.restore(); return; }
  const Hgt=[0,0,26,42,54][stage]||30; const shape=crop.shape||'leafy';
  ctx.strokeStyle=wilted?PAL.wilt:PAL.stem; ctx.lineWidth=3;
  // stem(s)
  const stems = shape==='bush'||shape==='leafy'?3: shape==='vine'?2:1;
  for(let s=0;s<stems;s++){ const ox=(s-(stems-1)/2)*12; ctx.beginPath(); ctx.moveTo(cx+ox,base); ctx.quadraticCurveTo(cx+ox+sway,base-Hgt*0.6,cx+ox+sway*1.5,base-Hgt); ctx.stroke(); }
  // leaves
  ctx.fillStyle=leafCol;
  const leaves= stage===2?4: stage===3?6:8;
  for(let i=0;i<leaves;i++){ const a=-0.9+i*(1.8/Math.max(1,leaves-1)); const lx=cx+Math.sin(a)*18+sway, ly=base-Hgt*0.45-Math.abs(Math.cos(a))*10-(i%3)*6; ctx.beginPath(); ctx.ellipse(lx,ly,9,5,a,0,Math.PI*2); ctx.fill(); }
  if(shape==='vine'){ ctx.strokeStyle=leafCol; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(cx,base); ctx.bezierCurveTo(cx+24,base-20,cx-24,base-36,cx+10+sway,base-Hgt); ctx.stroke(); }
  if(shape==='root'&&stage>=3){ ctx.fillStyle=fruitCol; ctx.beginPath(); ctx.ellipse(cx,base-2,10,7,0,0,Math.PI); ctx.fill(); }
  if(shape==='flower'||stage>=3&&shape==='bush'){ ctx.fillStyle=stage===4?fruitCol:'#ffb6d9'; for(let i=0;i<5;i++){ const fx=cx-14+i*7+sway, fy=base-Hgt+ (i%2)*6; ctx.beginPath(); ctx.arc(fx,fy,4,0,Math.PI*2); ctx.fill(); } }
  if(stage===4){
    ctx.save(); ctx.shadowColor=PAL.glow; ctx.shadowBlur=12; ctx.fillStyle=fruitCol;
    const n= shape==='stalk'?3:5;
    for(let i=0;i<n;i++){ const fx=cx-16+(i%3)*16+sway, fy=base-18-Math.floor(i/3)*16-(i%2)*8; ctx.beginPath(); ctx.arc(fx,fy,7,0,Math.PI*2); ctx.fill(); ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(fx-2,fy-2,2.5,0,Math.PI*2); ctx.fill(); ctx.fillStyle=fruitCol; }
    ctx.restore();
    if(shape==='stalk'){ ctx.fillStyle=fruitCol; ctx.beginPath(); ctx.ellipse(cx+sway,base-Hgt-6,6,12,0.3,0,Math.PI*2); ctx.fill(); }
  } else if(stage===3){ ctx.fillStyle=fruitCol; ctx.globalAlpha=0.75; ctx.beginPath(); ctx.arc(cx+8+sway,base-Hgt+4,5,0,Math.PI*2); ctx.arc(cx-10+sway,base-Hgt+10,4,0,Math.PI*2); ctx.fill(); }
  ctx.restore();
}
export default drawCrop;
