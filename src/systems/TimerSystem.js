export class TimerSystem {
    constructor(seconds = 0) {
        this.reset(seconds);
    }

    reset(seconds) {
        this.left = seconds;
        this.enabled = seconds > 0;
    }

    update(deltaTime) {
        if (this.enabled) {
            this.left = Math.max(
                0,
                this.left - deltaTime
            );
        }

        return this.enabled && this.left === 0;
    }
}