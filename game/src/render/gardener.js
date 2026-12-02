// gardener.js — Role: charming gardener holding CURRENT tool large & readable (can/seed/spray/hands).
import { PAL } from './palette.js';
export function drawGardener(ctx,S,x=770,y=560,t=0){
  const tool=(S&&S.tool)||'can'; const bob=Math.sin(t*2)*2; y+=bob;
  ctx.save();
  // shadow
  ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(x,y+92,34,9,0,0,Math.PI*2); ctx.fill();
  // legs / boots
  ctx.fillStyle='#5b7a9a'; ctx.fillRect(x-16,y+52,13,32); ctx.fillRect(x+4,y+52,13,32); ctx.fillStyle='#6b4a2a'; ctx.fillRect(x-18,y+82,16,8); ctx.fillRect(x+3,y+82,16,8);
  // apron body
  ctx.fillStyle='#f2a65a'; ctx.beginPath(); ctx.roundRect(x-24,y+8,48,50,10); ctx.fill(); ctx.fillStyle='#7ec8a9'; ctx.beginPath(); ctx.roundRect(x-16,y+22,32,34,6); ctx.fill();
  // head
  ctx.fillStyle='#ffd9b3'; ctx.beginPath(); ctx.arc(x,y-8,20,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#6b4a2a'; ctx.beginPath(); ctx.arc(x-7,y-10,2.5,0,Math.PI*2); ctx.arc(x+7,y-10,2.5,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='#b36b4a'; ctx.beginPath(); ctx.arc(x,y-4,7,0.2,Math.PI-0.2); ctx.stroke();
  // straw hat
  ctx.fillStyle='#f5d76e'; ctx.beginPath(); ctx.ellipse(x,y-24,30,8,0,0,Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.ellipse(x,y-28,16,10,0,Math.PI,Math.PI*2); ctx.fill(); ctx.fillStyle='#e67e22'; ctx.fillRect(x-16,y-26,32,4);
  // arm toward tool
  ctx.strokeStyle='#ffd9b3'; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(x+18,y+20); ctx.lineTo(x+44,y+34); ctx.stroke();
  // TOOL — big and readable
  if(tool==='can'){
    // watering can: large teal can at x+58
    ctx.fillStyle='#2a9db8'; ctx.beginPath(); ctx.roundRect(x+42,y+18,52,38,8); ctx.fill();
    ctx.fillStyle='#1f7a90'; ctx.beginPath(); ctx.moveTo(x+88,y+26); ctx.lineTo(x+112,y+12); ctx.lineTo(x+116,y+20); ctx.lineTo(x+92,y+38); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#f5c542'; ctx.beginPath(); ctx.arc(x+114,y+14,7,0,Math.PI*2); ctx.fill(); // rose head
    ctx.strokeStyle='#1f7a90'; ctx.lineWidth=5; ctx.beginPath(); ctx.arc(x+56,y+16,12,Math.PI,0); ctx.stroke(); // handle
    ctx.fillStyle=PAL.cream; ctx.font='bold 9px sans-serif'; ctx.textAlign='center'; ctx.fillText('WATER',x+68,y+42);
    // water drops if recently watered
    if(S&&(S._waterFx>0||S.tool==='can')){ ctx.fillStyle=PAL.water; for(let i=0;i<6;i++){ const dx=x+108+((i*13)%18)-8, dy=y+22+i*7+((t*40)%10); ctx.beginPath(); ctx.ellipse(dx,dy,2.5,4,0,0,Math.PI*2); ctx.fill(); } }
  } else if(tool==='seed'){
    ctx.fillStyle='#c98a3d'; ctx.beginPath(); ctx.roundRect(x+38,y+22,38,34,6); ctx.fill(); ctx.fillStyle=PAL.leaf; ctx.beginPath(); ctx.ellipse(x+57,y+34,9,6,-0.5,0,Math.PI*2); ctx.fill(); ctx.fillStyle=PAL.cream; ctx.font='bold 8px sans-serif'; ctx.textAlign='center'; ctx.fillText('SEEDS',x+57,y+50);
    ctx.fillStyle='#8a6238'; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.arc(x+44+i*8,y+14,2.5,0,Math.PI*2); ctx.fill(); }
  } else if(tool==='spray'){
    ctx.fillStyle='#e8e8e8'; ctx.beginPath(); ctx.roundRect(x+48,y+14,20,40,5); ctx.fill(); ctx.fillStyle='#8e44ad'; ctx.fillRect(x+48,y+26,20,12); ctx.fillStyle='#333'; ctx.fillRect(x+52,y+4,12,12); ctx.fillStyle=PAL.waterLight; for(let i=0;i<5;i++){ ctx.beginPath(); ctx.arc(x+78+i*4,y+8+i*3,2,0,Math.PI*2); ctx.fill(); }
  } else if(tool==='fert'){
    // fertilizer bag: simple sack with a green stripe and FERT label
    ctx.fillStyle='#8a6238'; ctx.beginPath(); ctx.roundRect(x+40,y+20,36,38,6); ctx.fill(); ctx.fillStyle='#3a9d4e'; ctx.fillRect(x+40,y+32,36,10); ctx.fillStyle='#6b4a2a'; ctx.fillRect(x+50,y+12,16,10);
    ctx.fillStyle=PAL.cream; ctx.font='bold 8px sans-serif'; ctx.textAlign='center'; ctx.fillText('FERT',x+58,y+52);
    ctx.fillStyle='#5a4020'; for(let i=0;i<4;i++){ ctx.beginPath(); ctx.arc(x+46+i*8,y+64,2.5,0,Math.PI*2); ctx.fill(); }
  } else { // hands / basket
    ctx.fillStyle='#c98a3d'; ctx.beginPath(); ctx.ellipse(x+52,y+44,24,13,0,0,Math.PI); ctx.fill(); ctx.strokeStyle='#8b5a2b'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(x+52,y+36,18,Math.PI,0); ctx.stroke();
    ctx.fillStyle='#e74c3c'; ctx.beginPath(); ctx.arc(x+44,y+36,6,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#f39c12'; ctx.beginPath(); ctx.arc(x+60,y+36,6,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
}
export default drawGardener;
