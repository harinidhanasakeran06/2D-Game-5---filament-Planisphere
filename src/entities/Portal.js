export class Portal {
    constructor(id) {
        this.id = id;
        this.active = false;
    }

    activate() {
        this.active = true;
    }

    reset() {
        this.active = false;
    }
}