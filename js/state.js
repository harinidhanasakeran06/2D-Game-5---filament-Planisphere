export function createState(levelIndex=0){
 return {levelIndex, moves:0, heat:0, matches:0, portals:0, selectedWheel:0, rotations:[], wheelValues:[], started:false, ended:false, won:false, timeLeft:0, lastSpin:0, flash:0};
}
export function resetForLevel(state,level){
 state.moves=level.moves;state.heat=0;state.matches=0;state.portals=0;state.selectedWheel=0;
 state.rotations=level.wheels.map(()=>0);state.wheelValues=level.wheels.map(()=>[0,1,2,3,4,5]);state.started=true;state.ended=false;state.won=false;state.timeLeft=level.timeLimit||0;state.flash=0;
}export function makeState(levelIndex = 0) {
    return {
        levelIndex,
        moves: 0,
        heat: 0,
        matches: 0,
        portals: 0,
        selectedWheel: 0,
        rotations: [],
        started: false,
        ended: false,
        won: false,
        timeLeft: 0
    };
}

export function resetState(state, level) {
    state.moves = level.moves;
    state.heat = 0;
    state.matches = 0;
    state.portals = 0;
    state.selectedWheel = 0;
    state.rotations = Array(level.wheels).fill(0);
    state.started = false;
    state.ended = false;
    state.won = false;
    state.timeLeft = level.timer;
}