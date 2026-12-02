// toastLog.js — Role: transient toast messages bottom-center.
export function drawToasts(ctx,S){ const toasts=(S&&S.toasts)||[]; if(!toasts.length) return; ctx.save(); toasts.slice(-3).forEach((t,i)=>{ const text=typeof t==='string'?t:(t.text||''); const y=660-i*34; ctx.fillStyle='rgba(30,20,10,0.85)'; const w=Math.max(220,text.length*8+32); ctx.beginPath(); ctx.roundRect(640-w/2,y,w,28,14); ctx.fill(); ctx.fillStyle='#fff'; ctx.font='13px sans-serif'; ctx.textAlign='center'; ctx.fillText(text,640,y+19); }); ctx.restore(); }
export default drawToasts;
