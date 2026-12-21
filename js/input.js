export function setupInput(canvas, game) {
    canvas.addEventListener("click", event => {
        const rect = canvas.getBoundingClientRect();

        const x = (event.clientX - rect.left) * 960 / rect.width;
        const y = (event.clientY - rect.top) * 600 / rect.height;

        if (y > 180 && y < 490) {
            const centers = game.centers();

            let best = 0;
            let distance = Infinity;

            centers.forEach((point, index) => {
                const d = Math.hypot(
                    x - point.x,
                    y - point.y
                );

                if (d < distance) {
                    distance = d;
                    best = index;
                }
            });

            game.select(best);

            if (distance < 150) {
                game.spin(1);
            }
        }
    });

    window.addEventListener("keydown", event => {
        if (
            ["ArrowLeft", "ArrowRight", " ", "r", "R", "1", "2"]
                .includes(event.key)
        ) {
            event.preventDefault();
        }

        if (event.key === "ArrowLeft") {
            game.spin(-1);
        }

        if (event.key === "ArrowRight") {
            game.spin(1);
        }

        if (event.key === " ") {
            game.confirm();
        }

        if (event.key.toLowerCase() === "r") {
            game.restart();
        }

        if (event.key === "1") {
            game.load(0);
        }

        if (event.key === "2") {
            game.load(1);
        }
    });
}