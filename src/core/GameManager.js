export class GameManager {
    constructor() {
        this.scene = "laboratory";
    }

    changeScene(name) {
        this.scene = name;
    }
}