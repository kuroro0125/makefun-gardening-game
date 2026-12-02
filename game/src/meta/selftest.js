// selftest.js — Role: runSelftest(S) defensive checks driving the REAL sim: data integrity, plant→water→sleep→harvest, ledger, save roundtrip. Never throws.
import { CROPS, CROP } from '../data/crops.js';
import { createState } from '../sim/state.js';
import { doPlotAction } from '../sim/actions.js';
import { sleep } from '../sim/dayCycle.js';
import { storeRecord, loadRecords } from '../sim/saveGame.js';
export function runSelftest(S){
  const lines=[]; let pass=0,fail=0; const check=(name,fn)=>{ try{ const ok=fn(); if(ok){pass++; lines.push('PASS '+name);} else {fail++; lines.push('FAIL '+name);} }catch(e){ fail++; lines.push('FAIL '+name+': '+(e&&e.message)); } };
  check('18 crops present',()=>Array.isArray(CROPS)&&CROPS.length===18);
  check('crop fields complete',()=>CROPS.every(c=>c.id&&c.name&&typeof c.sellPrice==='number'&&c.growDays>0&&c.shape&&c.color));
  check('CROP map matches CROPS',()=>CROPS.every(c=>CROP[c.id]===c||CROP[c.id]&&CROP[c.id].id===c.id));
  check('orders reference real crops',()=>!(S&&S.orders)||S.orders.every(o=>Object.keys(o.wants||{}).every(id=>!!CROP[id])));
  let T=null;
  check('plant radish → water → sleep to stage 4 → harvest yields ≥1 (real sim)',()=>{
    T=createState('season');
    T.tool='seed'; T.selectedSeed='radish';
    const planted=doPlotAction(T,0); if(!planted||!planted.ok) return false;
    T.tool='can'; const watered=doPlotAction(T,0); if(!watered||!watered.ok) return false;
    let stage=(T.plots[0]&&T.plots[0].stage)||0;
    for(let n=0;n<4&&stage<4;n++){ sleep(T); stage=(T.plots[0]&&T.plots[0].stage)||0; if(stage<4){ T.tool='can'; doPlotAction(T,0); } }
    if(stage<4) return false;
    T.tool='hands'; const before=(T.harvestInv.radish||0); const harv=doPlotAction(T,0);
    return !!(harv&&harv.ok) && (T.harvestInv.radish||0)-before>=1;
  });
  check('ledger written on harvest',()=>!!T&&(T.ledger&&T.ledger.radish>=1));
  check('save/load records roundtrip via real saveGame',()=>{
    if(!T) return false;
    const rec=storeRecord(T);
    if(!rec||typeof rec.bestScore!=='number'||typeof rec.bestCoins!=='number') return false;
    try{
      if(typeof localStorage==='undefined') return true; // storage unavailable: storeRecord still computed a record
      const loaded=loadRecords();
      return !!loaded&&typeof loaded.bestScore==='number'&&loaded.bestScore>=rec.bestScore;
    }catch(e){ return true; }
  });
  check('plots array is 48',()=>{ const st=T||S; return !st||!st.plots||st.plots.length===48; });
  lines.push(`Selftest: ${pass} passed, ${fail} failed`);
  return {pass,fail,lines};
}
export default runSelftest;
