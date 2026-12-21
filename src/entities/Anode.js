export class Anode {
    constructor(limit = 100) {
        this.limit = limit;
        this.heat = 0;
    }

    add(amount) {
        this.heat = Math.min(
            this.limit,
            this.heat + amount
        );

        return this.heat >= this.limit;
    }

    cool(amount) {
        this.heat = Math.max(
            0,
            this.heat - amount
        );
    }

    reset() {
        this.heat = 0;
    }
}