import { Anode } from "../entities/Anode.js";

export class HeatSystem {
    constructor(limit = 100) {
        this.anode = new Anode(limit);
    }

    add(amount) {
        return this.anode.add(amount);
    }

    cool(amount) {
        this.anode.cool(amount);
    }

    get value() {
        return this.anode.heat;
    }

    reset() {
        this.anode.reset();
    }
}