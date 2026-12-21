import { getLevel, exactMatch } from "./levels.js";
import { makeState, resetState } from "./state.js";
import { Renderer } from "./renderer.js";
import { ui, hud, addLog } from "./ui.js";
import { AudioFX } from "./audio.js";
import { clamp } from "./collision.js";

export class Game {
    constructor() {
        this.s = makeState();
        this.l = getLevel(0);
        this.r = new Renderer(ui.canvas);
        this.audio = new AudioFX();
        this.last = 0;

        this.load(0);

        requestAnimationFrame(t => this.loop(t));
    }

    centers() {
        return this.l.wheels === 2
            ? [
                { x: 330, y: 330 },
                { x: 630, y: 330 }
            ]
            : [
                { x: 250, y: 330 },
                { x: 480, y: 330 },
                { x: 710, y: 330 }
            ];
    }

    load(index) {
        this.l = getLevel(index);
        this.s = makeState(index);

        resetState(this.s, this.l);
        hud(this.s, this.l);

        this.show(
            "MISSION BRIEFING",
            this.l.name + " — " +
            (index
                ? "Two portal lanes, higher heat and a timer."
                : "Learn wheel rotation and constellation matching."),
            "Start Level " + (index + 1)
        );

        addLog("Loaded " + this.l.name + ".");
    }

    show(title, text, button) {
        ui.title.innerHTML = title;
        ui.text.textContent = text;
        ui.start.textContent = button;

        ui.overlay.classList.remove("hidden");

        ui.start.onclick = () => this.start();
    }

    start() {
        this.s.started = true;
        this.s.ended = false;

        ui.overlay.classList.add("hidden");
        ui.status.textContent = "ARRAY ACTIVE";

        addLog("Planisphere array engaged.");
    }

    restart() {
        this.load(this.s.levelIndex);
    }

    select(index) {
        this.s.selectedWheel = index;
        this.audio.beep(440);
    }

    spin(direction) {
        const state = this.s;

        if (!state.started || state.ended) return;

        if (state.moves <= 0) {
            return this.lose("Move budget exhausted.");
        }

        state.rotations[state.selectedWheel] =
            (state.rotations[state.selectedWheel] + direction + 6) % 6;

        state.moves--;

        state.heat = clamp(
            state.heat + this.l.heatPerSpin,
            0,
            100
        );

        this.audio.beep(620);

        addLog("Wheel " + (state.selectedWheel + 1) + " rotated.");

        if (state.heat >= 100) {
            return this.lose("Glass anodes overheated.");
        }

        hud(state, this.l);
    }

    confirm() {
        const state = this.s;

        if (!state.started || state.ended) return;

        const match = exactMatch(
            state.rotations[state.selectedWheel],
            state.selectedWheel,
            this.l.target
        );

        if (match) {
            state.matches++;
            state.portals++;

            state.moves = Math.min(
                this.l.moves,
                state.moves + 1
            );

            state.heat = Math.max(0, state.heat - 22);

            this.audio.beep(880, 0.15);

            addLog("EXACT MATCH! Move refunded and portal activated.");

            if (state.portals >= this.l.required) {
                state.ended = true;

                if (state.levelIndex === 0) {
                    this.show(
                        "LEVEL 1 COMPLETE",
                        "First portal opened. Continue to the split-sky laboratory.",
                        "Start Level 2"
                    );

                    ui.start.onclick = () => this.load(1);
                } else {
                    state.won = true;

                    this.show(
                        "MISSION COMPLETE",
                        "All portals are open. Laboratory stabilized.",
                        "Play Again"
                    );

                    ui.start.onclick = () => this.load(0);
                }
            } else {
                hud(state, this.l);
            }
        } else {
            addLog("Not an exact match. Try another alignment.");

            state.heat = clamp(
                state.heat + 5,
                0,
                100
            );

            if (state.heat >= 100) {
                return this.lose("Glass anodes overheated.");
            }

            hud(state, this.l);
        }
    }

    lose(message) {
        this.s.ended = true;

        this.show(
            "SYSTEM FAILURE",
            message,
            "Restart Level"
        );

        ui.start.onclick = () => this.restart();

        ui.status.textContent = "SYSTEM FAILURE";

        addLog(message);
    }

    loop(time) {
        const dt = (time - this.last) / 1000;
        this.last = time;

        if (this.s.started && !this.s.ended && this.l.timer) {
            this.s.timeLeft -= dt;

            if (this.s.timeLeft <= 0) {
                this.lose("Laboratory timing window expired.");
            }

            ui.objective.textContent =
                "Time remaining: " + Math.ceil(this.s.timeLeft) + "s";
        }

        this.r.draw(this.s, this.l, this);

        requestAnimationFrame(t => this.loop(t));
    }
}