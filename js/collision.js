export function hitCircle(x,y,cx,cy,r){return Math.hypot(x-cx,y-cy)<=r}
export function clamp(v,min,max){return Math.max(min,Math.min(max,v))}