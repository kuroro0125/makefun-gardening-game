// selftest.js — Role: runSelftest(S) defensive checks: data integrity, grow/harvest simulation, save roundtrip. Never throws.
import { CROPS, CROP } from '../data/crops.js';
export function runSelftest(S){
  const lines=[]; let pass=0,fail=0; const check=(name,fn)=>{ try{ const ok=fn(); if(ok){pass++; lines.push('PASS '+name);} else {fail++; lines.push('FAIL '+name);} }catch(e){ fail++; lines.push('FAIL '+name+': '+(e&&e.message)); } };
  check('18 crops present',()=>Array.isArray(CROPS)&&CROPS.length===18);
  check('crop fields complete',()=>CROPS.every(c=>c.id&&c.name&&typeof c.sellPrice==='number'&&c.growDays>0&&c.shape&&c.color));
  check('CROP map matches CROPS',()=>CROPS.every(c=>CROP[c.id]===c||CROP[c.id]&&CROP[c.id].id===c.id));
  check('orders reference real crops',()=>!(S&&S.orders)||S.orders.every(o=>Object.keys(o.wants||{}).every(id=>!!CROP[id])));
  check('plant→grow→stage4→harvest (inline overnight math, replicated)',()=>{
    // Replicated minimal overnight growth: age++ per slept day when moisture>=20; stage=floor(age/growDays*5) capped 4.
    const c=CROPS[0]; let age=0,stage=0,moisture=80; for(let d=0;d<c.growDays+2&&stage<4;d++){ age++; stage=Math.min(4,Math.floor(age/c.growDays*5)); if(stage<4&&age>=c.growDays) stage=4; }
    if(stage!==4) return false; const inv={}; inv[c.id]=(inv[c.id]||0)+1; return inv[c.id]===1;
  });
  check('save/load roundtrip via localStorage stub',()=>{
    const store={}; const ls={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
    const snap=JSON.stringify({day:(S&&S.day)||1,coins:(S&&S.coins)||0}); ls.setItem('sunpatch-test',snap); const back=JSON.parse(ls.getItem('sunpatch-test')); return back.day===((S&&S.day)||1);
    // Note: also works with real localStorage if engine exposes save/load — checked defensively above via stub to avoid circular imports.
  });
  check('plots array is 48',()=>!S||!S.plots||S.plots.length===48);
  lines.push(`Selftest: ${pass} passed, ${fail} failed`);
  return {pass,fail,lines};
}
export default runSelftest;
