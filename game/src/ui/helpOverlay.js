// helpOverlay.js — Role: How-to overlay from TEXTS.howTo + tips, Back button.
import { PAL } from '../render/palette.js';
import { TEXTS } from '../data/texts.js';
export const BACK_RECT={x:40,y:720,w:140,h:44};
export function drawHelp(ctx,S){
  ctx.save(); ctx.fillStyle='rgba(30,25,15,0.55)'; ctx.fillRect(0,0,1280,800); ctx.fillStyle=PAL.parchment; ctx.beginPath(); ctx.roundRect(190,70,900,640,20); ctx.fill();
  ctx.fillStyle=PAL.ink; ctx.font='bold 32px sans-serif'; ctx.textAlign='left'; ctx.fillText('❓ How to Play SUNPATCH',230,130);
  const lines=(TEXTS&&TEXTS.howTo)||['Select a seed, click a bed to plant.','Use the watering can to keep soil moist (blue bar).','Crops grow overnight when you Sleep.','Harvest with Hands at stage 4 (glowing fruit).','Fulfil Orders on the right for bonus coins.','Watch the calendar: Festival is Day 14!','Spray pests, use fertilizer, buy upgrades in the Shop.'];
  ctx.font='17px sans-serif'; lines.forEach((l,i)=>ctx.fillText('• '+l,230,180+i*34));
  ctx.font='bold 16px sans-serif'; ctx.fillText('Tips: Rain waters for free • Dry soil = light brown • Wilted crops droop brown',230,180+lines.length*34+20);
  ctx.fillStyle=PAL.leaf; ctx.beginPath(); ctx.roundRect(230,620,160,44,10); ctx.fill(); ctx.fillStyle='#fff'; ctx.font='bold 18px sans-serif'; ctx.textAlign='center'; ctx.fillText('← Back',310,648); ctx.restore();
}
export function helpClick(S,x,y){ if(x>=230&&x<390&&y>=620&&y<664) return {type:'screen',screen:(S&&S._prevScreen)||'garden'}; if(x>=40&&x<180&&y>=720&&y<764) return {type:'screen',screen:'garden'}; return null; }
export default drawHelp;
