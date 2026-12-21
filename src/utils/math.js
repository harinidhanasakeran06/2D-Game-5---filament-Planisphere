export const clamp = (number, min, max) => {
    return Math.max(min, Math.min(max, number));
};

export const mod = (number, divisor) => {
    return ((number % divisor) + divisor) % divisor;
};

export const distance = (x1, y1, x2, y2) => {
    return Math.hypot(
        x2 - x1,
        y2 - y1
    );
};