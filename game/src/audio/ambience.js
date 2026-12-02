// ambience.js — Role: WebAudio ambience: gentle wind + birds by day, rain noise when raining.
let nodes=null, AC=null;
export function startAmbience(S){
  try{
    if(nodes) { updateAmbience(S); return; }
    AC=new (window.AudioContext||window.webkitAudioContext)();
    const master=AC.createGain(); master.gain.value=0.05; master.connect(AC.destination);
    // wind: looped filtered noise
    const len=AC.sampleRate*2, buf=AC.createBuffer(1,len,AC.sampleRate), d=buf.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1;
    const src=AC.createBufferSource(); src.buffer=buf; src.loop=true; const f=AC.createBiquadFilter(); f.type='lowpass'; f.frequency.value=(S&&(S.weather==='rain'||S.weather==='downpour'))?3000:400;
    const g=AC.createGain(); g.gain.value=(S&&(S.weather==='rain'||S.weather==='downpour'))?1.6:0.5; src.connect(f).connect(g).connect(master); src.start();
    // birds: periodic chirps
    const birdTimer=setInterval(()=>{ if(!nodes) return; if(S&&(S.weather==='rain'||S.weather==='downpour')) return; const o=AC.createOscillator(),bg=AC.createGain(); o.type='sine'; o.frequency.setValueAtTime(2200+Math.random()*800,AC.currentTime); o.frequency.exponentialRampToValueAtTime(3000,AC.currentTime+0.08); bg.gain.setValueAtTime(0.12,AC.currentTime); bg.gain.exponentialRampToValueAtTime(0.001,AC.currentTime+0.12); o.connect(bg).connect(master); o.start(); o.stop(AC.currentTime+0.13); },4200);
    nodes={master,src,f,g,birdTimer};
  }catch(e){}
}
export function updateAmbience(S){ if(!nodes) return; const raining=S&&(S.weather==='rain'||S.weather==='downpour'); nodes.f.frequency.value=raining?3000:400; nodes.g.gain.value=raining?1.6:0.5; }
export function stopAmbience(){ try{ if(nodes){ clearInterval(nodes.birdTimer); nodes.src.stop(); AC.close(); } }catch(e){} nodes=null; AC=null; }
export default startAmbience;
