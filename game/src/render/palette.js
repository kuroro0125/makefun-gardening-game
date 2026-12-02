// palette.js — Role: central color constants for SUNPATCH (soil, greens, sky, wood, parchment).
export const PAL = {
  soilDry:'#b08954', soilWet:'#6b4a2a', soilMid:'#8a6238', soilRow:'#7a5630', bedEdge:'#5d4020',
  grass:'#7ec850', grassDark:'#5da83a', grassLight:'#a8e070', path:'#d9c08a',
  leaf:'#3fa34d', leafLight:'#6fcf7a', leafDark:'#2a7a35', stem:'#3a8a3f',
  skyDay:'#87ceeb', skyGolden:'#ffb347', skyRain:'#7a8a99', skyFrost:'#cfe8f5',
  wood:'#8b5a2b', woodDark:'#5d3a17', woodLight:'#c49a5c',
  parchment:'#fdf3d8', parchmentDark:'#e8d5a3', ink:'#3b2a1a', inkSoft:'#6b5540',
  coin:'#f5c542', coinDark:'#c99612', energy:'#ff8a5c', health:'#e85d5d',
  water:'#4aa3e8', waterLight:'#8ecfff', white:'#ffffff', cream:'#fffaf0',
  fence:'#a67c4a', roof:'#c95d3a', cottage:'#f5e0b8', window:'#ffe9a0',
  spring:'#a8e6a0', summer:'#ffd93d', autumn:'#ff9a3d', frost:'#bfe3ff',
  pest:'#8e44ad', wilt:'#9a7b4f', glow:'#fff3a0'
};
export const SEASON_TINT = { spring:'#d8f5c8', summer:'#fff2b0', autumn:'#ffd9a0', winter:'#dcefff', Spring:'#d8f5c8', Summer:'#fff2b0' };
export function seasonOf(S){ if(!S) return 'spring'; if(S.day<=7) return 'spring'; return 'summer'; }
export function lerpColor(a,b,t){ try{ const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16); const r=Math.round(((pa>>16)&255)+(((pb>>16)&255)-((pa>>16)&255))*t); const g=Math.round(((pa>>8)&255)+(((pb>>8)&255)-((pa>>8)&255))*t); const bl=Math.round((pa&255)+((pb&255)-(pa&255))*t); return `rgb(${r},${g},${bl})`; }catch(e){ return a; } }
export default PAL;
