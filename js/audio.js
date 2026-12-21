export class AudioFX {
    constructor() {
        this.enabled = false;
        this.ctx = null;
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    beep(freq = 500, duration = 0.08) {
        if (!this.enabled) return;

        try {
            this.ctx ||= new (
                window.AudioContext || window.webkitAudioContext
            )();

            const oscillator = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            oscillator.frequency.value = freq;

            gain.gain.setValueAtTime(
                0.06,
                this.ctx.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                this.ctx.currentTime + duration
            );

            oscillator.connect(gain);
            gain.connect(this.ctx.destination);

            oscillator.start();
            oscillator.stop(this.ctx.currentTime + duration);
        } catch (error) {
            console.log("Audio unavailable.");
        }
    }
}