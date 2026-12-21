export const hitCircle = (x, y, cx, cy, radius) => {
    return Math.hypot(x - cx, y - cy) <= radius;
};

export const clamp = (value, min, max) => {
    return Math.max(min, Math.min(max, value));
};