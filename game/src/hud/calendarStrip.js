// calendarStrip.js — Role: 14-day calendar strip, today highlighted, past checked, forecast + festival.
import { WEATHERS } from '../data/weatherTable.js';
function wIcon(id){ try{ const w=(WEATHERS||[]).find(x=>x.id===id||x.name===id); return w?(w.icon||w.emoji||'☀'): '☀'; }catch(e){ return '☀'; } }
export const CAL_RECT={x:340,y:66,w:540,h:36};
export function drawCalendarStrip(ctx,S){
  const x=CAL_RECT.x,y=CAL_RECT.y,w=CAL_RECT.w; const day=(S&&S.day)||1;
  ctx.save(); ctx.fillStyle='rgba(255,250,240,0.96)'; ctx.beginPath(); ctx.roundRect(x,y,w,36,8); ctx.fill(); ctx.strokeStyle='#c9a86a'; ctx.stroke();
  ctx.fillStyle='#3b2a1a'; ctx.font='bold 10px sans-serif'; ctx.textAlign='left'; ctx.fillText('📅 CALENDAR',x+6,y+22);
  const bx=x+92, bw=(w-100)/14;
  for(let d=1;d<=14;d++){
    const cx=bx+(d-1)*bw;
    ctx.fillStyle= d===day?'#ffd93d': d<day?'#d8e8c8':'#fff'; ctx.fillRect(cx+1,y+5,bw-2,26); ctx.strokeStyle='#c9a86a'; ctx.strokeRect(cx+1,y+5,bw-2,26);
    ctx.fillStyle='#3b2a1a'; ctx.font='bold 9px sans-serif'; ctx.textAlign='center';
    if(d<day) ctx.fillText('✓'+d,cx+bw/2,y+17); else ctx.fillText(''+d,cx+bw/2,y+17);
    ctx.font='9px sans-serif'; if(d===14) ctx.fillText('★',cx+bw/2,y+28); else if(d===day+1&&S&&S.forecast) ctx.fillText(wIcon(S.forecast),cx+bw/2,y+28); else if(d===day) ctx.fillText(wIcon(S.weather),cx+bw/2,y+28);
  }
  ctx.fillStyle='#c0392b'; ctx.font='bold 8px sans-serif'; ctx.textAlign='right'; ctx.fillText('★ Festival Day 14',x+w-4,y+ -2+8);
  ctx.restore();
}
export default drawCalendarStrip;
