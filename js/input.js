export function setupInput(canvas,game){
 canvas.addEventListener('click',e=>{
  const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*canvas.width/rect.width,y=(e.clientY-rect.top)*canvas.height/rect.height;
  if(y>165&&y<510){const count=game.level.wheels.length;const centers=game.getWheelCenters();let best=0,dist=Infinity;centers.forEach((c,i)=>{const d=Math.hypot(x-c.x,y-c.y);if(d<dist){dist=d;best=i;}});game.selectWheel(best);if(dist<150)game.spin(1);}
 });
 window.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight',' ','r','R','1','2'].includes(e.key))e.preventDefault();
  if(e.key==='ArrowLeft')game.spin(-1);if(e.key==='ArrowRight')game.spin(1);
  if(e.key===' ')game.confirmMatch();if(e.key==='r'||e.key==='R')game.restart();
  if(e.key==='1')game.loadLevel(0);if(e.key==='2')game.loadLevel(1);
 });
}