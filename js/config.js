export const CONFIG = {
    HEAT_LIMIT: 100,
    STAR_COUNT: 6,

    levels: [
        {
            name: "Level 1 — Star Nursery",
            tag: "GUIDED",
            moves: 8,
            heatPerSpin: 9,
            target: [0, 2, 4],
            required: 1,
            timer: 0,
            wheels: 2
        },

        {
            name: "Level 2 — Split-Sky Array",
            tag: "DUAL TARGET",
            moves: 11,
            heatPerSpin: 14,
            target: [1, 3, 5],
            required: 2,
            timer: 75,
            wheels: 3
        }
    ]
};