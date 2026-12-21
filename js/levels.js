import { CONFIG } from "./config.js";

export const getLevel = index =>
    CONFIG.levels[
        Math.max(0, Math.min(index, CONFIG.levels.length - 1))
    ];

export function signature(rotation, wheel) {
    return [
        (rotation + wheel) % 6,
        (rotation + 2 + wheel) % 6,
        (rotation + 4 + wheel) % 6
    ].sort((a, b) => a - b);
}

export function exactMatch(rotation, wheel, target) {
    const current = signature(rotation, wheel).join(",");
    const required = [...target].sort((a, b) => a - b).join(",");

    return current === required;
}