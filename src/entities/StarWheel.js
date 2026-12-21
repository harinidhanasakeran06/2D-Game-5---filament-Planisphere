export class StarWheel {
    constructor(id, x, y) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.rotation = 0;
        this.selected = false;
    }

    spin(step) {
        this.rotation = (this.rotation + step + 6) % 6;
    }
}