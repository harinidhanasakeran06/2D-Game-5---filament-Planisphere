export class Renderer {
    constructor(canvas) {
        this.c = canvas.getContext("2d");
        this.canvas = canvas;
    }

    star(x, y, radius) {
        const c = this.c;

        c.beginPath();

        for (let i = 0; i < 10; i++) {
            const angle = -Math.PI / 2 + i * Math.PI / 5;
            const r = i % 2 ? radius * 0.42 : radius;

            c.lineTo(
                x + Math.cos(angle) * r,
                y + Math.sin(angle) * r
            );
        }

        c.closePath();
        c.fill();
    }

    draw(state, level, game) {
        const c = this.c;
        const w = 960;
        const h = 600;

        c.clearRect(0, 0, w, h);

        const gradient = c.createLinearGradient(0, 0, 0, h);

        gradient.addColorStop(0, "#14243a");
        gradient.addColorStop(1, "#050a13");

        c.fillStyle = gradient;
        c.fillRect(0, 0, w, h);

        c.strokeStyle = "#19304a";

        for (let x = 0; x < w; x += 40) {
            c.beginPath();
            c.moveTo(x, 0);
            c.lineTo(x, h);
            c.stroke();
        }

        for (let y = 0; y < h; y += 40) {
            c.beginPath();
            c.moveTo(0, y);
            c.lineTo(w, y);
            c.stroke();
        }

        c.fillStyle = "#66f3ff";
        c.font = "bold 12px Segoe UI";

        c.fillText(
            "TUNGSTEN-GLOW PLANISPHERE ARRAY",
            28,
            25
        );

        for (let i = 0; i < 5; i++) {
            const x = 60 + i * 190;

            c.strokeStyle = "#34516b";
            c.lineWidth = 3;

            c.beginPath();
            c.roundRect(x, 42, 65, 92, 30);
            c.stroke();

            c.fillStyle = "#66f3ff33";
            c.fill();
        }

        const centers = game.centers();

        centers.forEach((point, index) => {
            this.wheel(
                point.x,
                point.y,
                state.rotations[index],
                index === state.selectedWheel
            );
        });

        c.fillStyle = "#17283d";
        c.beginPath();
        c.roundRect(710, 40, 220, 100, 10);
        c.fill();

        c.fillStyle = "#66f3ff";
        c.fillText("TARGET SIGNAL", 730, 62);

        level.target.forEach((star, index) => {
            c.fillStyle = "#ffcf69";
            this.star(755 + index * 55, 95, 11);
        });

        for (let i = 0; i < level.required; i++) {
            const x = 350 + i * 260;

            c.strokeStyle =
                state.portals > i ? "#66f3ff" : "#34465c";

            c.lineWidth = 7;
            c.beginPath();

            c.ellipse(
                x,
                530,
                58,
                25,
                0,
                0,
                Math.PI * 2
            );

            c.stroke();
        }

        c.fillStyle = "#9bb6d2";
        c.font = "11px Segoe UI";
        c.fillText("SKY PORTAL", 315, 575);

        c.fillStyle = "#17283d";
        c.beginPath();
        c.roundRect(30, 535, 220, 18, 8);
        c.fill();

        c.fillStyle =
            state.heat > 70 ? "#ff6eaa" : "#ffcf69";

        c.beginPath();
        c.roundRect(
            30,
            535,
            220 * state.heat / 100,
            18,
            8
        );
        c.fill();

        c.fillStyle = "#d9e7f5";
        c.fillText("GLASS ANODE TEMPERATURE", 30, 525);
    }

    wheel(x, y, rotation, selected) {
        const c = this.c;
        const radius = 105;

        c.save();
        c.translate(x, y);
        c.rotate(rotation * Math.PI / 3);

        c.shadowColor = selected ? "#66f3ff" : "#ffcf69";
        c.shadowBlur = selected ? 18 : 6;

        c.strokeStyle = selected ? "#66f3ff" : "#d3a95d";
        c.lineWidth = 5;

        c.beginPath();
        c.arc(0, 0, radius, 0, Math.PI * 2);
        c.stroke();

        c.shadowBlur = 0;
        c.strokeStyle = "#45617e";
        c.lineWidth = 2;

        for (let i = 0; i < 6; i++) {
            const angle = i * Math.PI / 3;

            c.beginPath();
            c.moveTo(0, 0);

            c.lineTo(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius
            );

            c.stroke();

            c.fillStyle = "#ffcf69";

            this.star(
                Math.cos(angle) * radius * 0.75,
                Math.sin(angle) * radius * 0.75,
                13
            );
        }

        c.fillStyle = "#101b2d";
        c.beginPath();
        c.arc(0, 0, 30, 0, Math.PI * 2);
        c.fill();

        c.strokeStyle = "#66f3ff";
        c.beginPath();
        c.arc(0, 0, 25, 0, Math.PI * 2);
        c.stroke();

        c.fillStyle = "#e7f8ff";
        c.font = "bold 12px Segoe UI";
        c.textAlign = "center";
        c.fillText("SPIN", 0, 4);

        c.restore();

        if (selected) {
            c.strokeStyle = "#66f3ff";
            c.setLineDash([5, 5]);

            c.beginPath();
            c.arc(x, y, radius + 14, 0, Math.PI * 2);
            c.stroke();

            c.setLineDash([]);
        }
    }
}