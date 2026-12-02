// sfx.js — Role: synthesized WebAudio SFX blips (plant/water/harvest/coin/error/sleep), defensive event hook.
let AC=null; function ac(){ try{ if(!AC) AC=new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); return AC; }catch(e){ return null; } }
function tone(freq,dur=0.12,type='sine',gain=0.15,slide=0){ const c=ac(); if(!c) return; const o=c.createOscillator(),g=c.createGain(); o.type=type; o.frequency.setValueAtTime(freq,c.currentTime); if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(40,freq+slide),c.currentTime+dur); g.gain.setValueAtTime(gain,c.currentTime); g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+dur); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime+dur); }
function noise(dur=0.3,gain=0.12,freq=1200){ const c=ac(); if(!c) return; const len=c.sampleRate*dur, buf=c.createBuffer(1,len,c.sampleRate), d=buf.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1; const src=c.createBufferSource(); src.buffer=buf; const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=freq; const g=c.createGain(); g.gain.value=gain; src.connect(f).connect(g).connect(c.destination); src.start(); }
export function playSfx(name){
  try{
    if(name==='plant'){ tone(300,0.1,'triangle',0.15,200); }
    else if(name==='water'){ noise(0.35,0.14,900); tone(500,0.2,'sine',0.05,-200); }
    else if(name==='harvest'){ tone(600,0.08,'square',0.1,300); setTimeout(()=>tone(900,0.12,'square',0.1),70); }
    else if(name==='coin'){ tone(950,0.08,'square',0.12); setTimeout(()=>tone(1350,0.15,'square',0.12),80); }
    else if(name==='error'){ tone(160,0.2,'sawtooth',0.1,-40); }
    else if(name==='sleep'){ tone(523,0.3,'sine',0.1); setTimeout(()=>tone(392,0.4,'sine',0.1),180); }
    else if(name==='click'){ tone(700,0.05,'sine',0.07); }
  }catch(e){}
}
try{ if(typeof window!=='undefined'&&window.addEventListener) window.addEventListener('sunpatch-sfx',e=>playSfx(e.detail)); }catch(e){}
export default playSfx;
