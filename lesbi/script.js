
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
let width, height;

let mouse = {
    x: null,
    y: null
};

// CONFIGURACIÓN
const CONFIG = {
    maxParticles: 160,
    connectionDistance: 125,
    mouseDistance: 130,
    particleColor: "57,255,20"
};

// AJUSTAR CANVAS
function resize() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const amount = Math.min(
        CONFIG.maxParticles,
        Math.max(45, Math.floor(width * height / 8500))
    );

    particles = [];

    for (let i = 0; i < amount; i++) {

        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,

            vx: (Math.random() - .5) * .5,
            vy: (Math.random() - .5) * .5,

            radius: Math.random() * 2 + .5,
            alpha: Math.random()
        });

    }
}

// MOUSE
window.addEventListener("mousemove", e => {

    mouse.x = e.clientX;
    mouse.y = e.clientY;

});

// TOUCH
window.addEventListener("touchmove", e => {

    mouse.x = e.touches[0].clientX;
    mouse.y = e.touches[0].clientY;

}, { passive: true });

window.addEventListener("touchend", () => {

    mouse.x = null;
    mouse.y = null;

});

// SALIR DEL NAVEGADOR
window.addEventListener("mouseout", e => {

    if (!e.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }

});

// DIBUJAR PARTÍCULAS
function drawParticles() {

    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, i) => {

        // MOVIMIENTO
        p.x += p.vx;
        p.y += p.vy;

        // REBOTAR EN LOS BORDES
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // INTERACCIÓN CON EL CURSOR
        if (mouse.x !== null) {

            let dx = mouse.x - p.x;
            let dy = mouse.y - p.y;

            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONFIG.mouseDistance && distance > 0) {

                p.x -= dx / distance * .8;
                p.y -= dy / distance * .8;

            }

        }

        // DIBUJAR PARTÍCULA
        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(${CONFIG.particleColor},${.3 + p.alpha * .7})`;

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#39ff14";

        ctx.fill();

        ctx.shadowBlur = 0;

        // CONSTELACIONES
        for (let j = i + 1; j < particles.length; j++) {

            let p2 = particles[j];

            let dx = p.x - p2.x;
            let dy = p.y - p2.y;

            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONFIG.connectionDistance) {

                ctx.beginPath();

                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);

                ctx.strokeStyle =
                    `rgba(${CONFIG.particleColor},${(1 - distance / CONFIG.connectionDistance) * .35})`;

                ctx.lineWidth = .7;
                ctx.stroke();

            }

        }

    });

}

// ANIMACIÓN
function animate() {

    drawParticles();

    requestAnimationFrame(animate);

}

// INICIAR
window.addEventListener("resize", resize);

resize();
animate();
