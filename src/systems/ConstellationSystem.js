export const normalize = array => {
    return [...array].sort((a, b) => a - b);
};

export const isMatch = (current, target) => {
    return normalize(current).join(",") ===
        normalize(target).join(",");
};