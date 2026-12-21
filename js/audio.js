export class AudioFX{
 constructor(){this.enabled=false;this.ctx=null}
 toggle(){this.enabled=!this.enabled;return this.enabled}
 beep(freq=520,duration=.08){if(!this.enabled)return;try{this.ctx ||= new (window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.07,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration)}catch{}}
}