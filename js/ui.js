const $ = id => document.getElementById(id);

export const ui = {
    canvas: $("gameCanvas"),
    overlay: $("overlay"),
    title: $("overlayTitle"),
    text: $("overlayText"),
    start: $("startBtn"),
    restart: $("restartBtn"),
    sound: $("soundBtn"),
    level: $("levelName"),
    tag: $("levelTag"),
    objective: $("objective"),
    moves: $("movesValue"),
    heat: $("heatValue"),
    matches: $("matchesValue"),
    portals: $("portalsValue"),
    stars: $("targetStars"),
    hint: $("targetHint"),
    status: $("statusText"),
    log: $("logList")
};

export function hud(state, level) {
    ui.level.textContent = level.name;
    ui.tag.textContent = level.tag;

    ui.objective.textContent = level.timer
        ? `Dual portal challenge. Finish before ${level.timer}s.`
        : "Align a constellation to activate a sky portal.";

    ui.moves.textContent = state.moves;
    ui.heat.textContent = state.heat + "%";

    ui.heat.style.color =
        state.heat > 70 ? "#ff6eaa" : "#ffcf69";

    ui.matches.textContent = state.matches;

    ui.portals.textContent =
        `${state.portals} / ${level.required}`;

    ui.stars.innerHTML = level.target
        .map(() => "<span></span>")
        .join("");

    ui.hint.textContent =
        "Rotate selected wheel, then press Space to check exact alignment.";
}

export function addLog(message) {
    const li = document.createElement("li");
    li.textContent = message;

    ui.log.prepend(li);

    while (ui.log.children.length > 8) {
        ui.log.lastChild.remove();
    }
}