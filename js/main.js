import { Game } from "./game.js";
import { setupInput } from "./input.js";
import { ui } from "./ui.js";

const game = new Game();

setupInput(ui.canvas, game);

ui.restart.addEventListener("click", () => {
    game.restart();
});

ui.sound.addEventListener("click", () => {
    const on = game.audio.toggle();

    ui.sound.textContent = "♫ Sound: " + (on ? "On" : "Off");
});