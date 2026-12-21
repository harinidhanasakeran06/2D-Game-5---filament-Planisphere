import {CONFIG} from './config.js';
export class Renderer{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');}
 draw(state,level,game){
  const c=this.ctx,w=this.canvas.width,h=this.canvas.height;c.clearRect(0,0,w,h);
  const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#101b2d');bg.addColorStop(1,'#050a13');c.fillStyle=bg;c.fillRect(0,0,w,h);
  // laboratory grid and glowing vacuum tubes
  c.strokeStyle='#18304a';c.lineWidth=1;for(let x=0;x<w;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
  for(let i=0;i<5;i++){const x=70+i*205;c.strokeStyle='#34516b';c.lineWidth=3;c.beginPath();c.roundRect(x,40,70,100,35);c.stroke();c.fillStyle='#66f3ff22';c.fill();c.fillStyle='#66f3ff';c.fillRect(x+10,85,50,4)}
  c.fillStyle='#9bb6d2';c.font='bold 12px Segoe UI';c.fillText('TUNGSTEN-GLOW PLANISPHERE ARRAY',30,25);
  const centers=game.getWheelCenters();
  centers.forEach((p,i)=>this.drawWheel(p.x,p.y,state.rotations[i],i===state.selectedWheel,state.heat));
  // Target constellation at top right
  c.fillStyle='#17283d';c.beginPath();c.roundRect(710,40,220,100,12);c.fill();c.strokeStyle='#35526d';c.stroke();
  c.fillStyle='#66f3ff';c.font='bold 11px Segoe UI';c.fillText('TARGET SIGNAL',730,62);
  level.target.forEach((s,i)=>{const x=755+i*55,y=95;c.fillStyle='#ffcf69';this.star(x,y,11);c.fillStyle='#fff2bd';c.fillRect(x-2,y-2,4,4)});
  // portal gates
  for(let i=0;i<level.required;i++){const x=350+i*260;c.strokeStyle=state.portals>i?'#66f3ff':'#34465c';c.lineWidth=7;c.beginPath();c.ellipse(x,530,58,25,0,0,Math.PI*2);c.stroke();if(state.portals>i){c.shadowColor='#66f3ff';c.shadowBlur=20;c.stroke();c.shadowBlur=0}}
  c.fillStyle='#9bb6d2';c.font='11px Segoe UI';c.fillText('SKY PORTAL',315,575);
  // Heat bar
  c.fillStyle='#17283d';c.beginPath();c.roundRect(30,535,220,18,8);c.fill();c.fillStyle=state.heat>70?'#ff6eaa':'#ffcf69';c.beginPath();c.roundRect(30,535,220*state.heat/100,18,8);c.fill();c.fillStyle='#d9e7f5';c.font='10px Segoe UI';c.fillText('GLASS ANODE TEMPERATURE',30,525);
  if(state.ended){c.fillStyle='#02061199';c.fillRect(0,0,w,h);}
 }
 drawWheel(x,y,rotation,selected,heat){
  const c=this.ctx,r=CONFIG.wheelRadius;c.save();c.translate(x,y);c.rotate(rotation*Math.PI/3);
  c.shadowColor=selected?'#66f3ff':'#ffcf69';c.shadowBlur=selected?20:8;c.strokeStyle=selected?'#66f3ff':'#d3a95d';c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();c.shadowBlur=0;
  c.strokeStyle='#45617e';c.lineWidth=2;for(let i=0;i<6;i++){const a=i*Math.PI/3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*r,Math.sin(a)*r);c.stroke();this.star(Math.cos(a)*r*.76,Math.sin(a)*r*.76,13)}
  c.fillStyle='#101b2d';c.beginPath();c.arc(0,0,34,0,Math.PI*2);c.fill();c.strokeStyle='#66f3ff';c.lineWidth=3;c.beginPath();c.arc(0,0,28,0,Math.PI*2);c.stroke();c.fillStyle='#e7f8ff';c.font='bold 14px Segoe UI';c.textAlign='center';c.fillText('SPIN',0,5);c.restore();
  if(selected){c.strokeStyle='#66f3ff';c.setLineDash([5,5]);c.beginPath();c.arc(x,y,r+15,0,Math.PI*2);c.stroke();c.setLineDash([])}
 }
 star(x,y,r){const c=this.ctx;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()}
}