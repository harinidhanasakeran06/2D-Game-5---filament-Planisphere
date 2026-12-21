import {CONFIG} from './config.js';
export const getLevel=(index)=>CONFIG.levels[Math.max(0,Math.min(index,CONFIG.levels.length-1))];
export const targetFor=(level)=>level.target;
export function isExactMatch(state,level){
 const wheel=state.rotations[state.selectedWheel]||0;
 // Each wheel presents a 3-star constellation; exact alignment is a target pattern match.
 const pattern=[(wheel+state.selectedWheel)%6,(wheel+2+state.selectedWheel)%6,(wheel+4+state.selectedWheel)%6].sort((a,b)=>a-b);
 return pattern.join(',')===level.target.slice().sort((a,b)=>a-b).join(',');
}