const $=id=>document.getElementById(id);
export const ui={canvas:$('gameCanvas'),overlay:$('overlay'),overlayTitle:$('overlayTitle'),overlayText:$('overlayText'),startBtn:$('startBtn'),restartBtn:$('restartBtn'),soundBtn:$('soundBtn'),levelName:$('levelName'),levelTag:$('levelTag'),objective:$('objective'),movesValue:$('movesValue'),heatValue:$('heatValue'),matchesValue:$('matchesValue'),portalsValue:$('portalsValue'),targetStars:$('targetStars'),targetHint:$('targetHint'),statusText:$('statusText'),logList:$('logList')};
export function updateHUD(state,level){
 ui.levelName.textContent=level.name;ui.levelTag.textContent=level.tag;ui.objective.textContent=level.description;
 ui.movesValue.textContent=state.moves;ui.heatValue.textContent=`${Math.round(state.heat)}%`;ui.heatValue.style.color=state.heat>70?'#ff6eaa':'#ffcf69';
 ui.matchesValue.textContent=state.matches;ui.portalsValue.textContent=`${state.portals} / ${level.required}`;
 ui.targetStars.innerHTML=level.target.map(()=>'<span></span>').join('');
 ui.targetHint.textContent=level.timeLimit?`Time remaining: ${Math.ceil(state.timeLeft)}s • Match the pattern exactly to refund a move.`:'Exact matches refund one move. Avoid overheating the anodes.';
}
export function log(message){const li=document.createElement('li');li.textContent=message;ui.logList.prepend(li);while(ui.logList.children.length>7)ui.logList.lastChild.remove();}
