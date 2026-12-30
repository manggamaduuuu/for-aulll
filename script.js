
const canvas = document.getElementById("bouquet");
const ctx = canvas.getContext("2d");

const W = 120;
const H = 150;

canvas.width = W;
canvas.height = H;

// Kanvas untuk membuat gambar buket
const art = document.createElement("canvas");
art.width = W;
art.height = H;

const pen = art.getContext("2d");

// Palet warna
const C = {
    yellow: "#F6C43D",
    gold: "#E6A91F",
    bright: "#FFE477",
    orange: "#C98217",
    brown: "#59331C",
    brown2: "#754627",
    brown3: "#382014",
    green: "#315C35",
    green2: "#477B43",
    green3: "#72934D",
    paper: "#B77B4E",
    paper2: "#D49A68",
    paper3: "#875638",
    paper4: "#E1B17D",
    ribbon: "#B85A43"
};

// Pixel helper
function px(x, y, color, size = 1) {
    pen.fillStyle = color;
    pen.fillRect(
        Math.round(x),
        Math.round(y),
        size,
        size
    );
}

// Bentuk daun
function leaf(cx, cy, width, height, angle, color) {
    for (let y = -height; y <= height; y++) {
        for (let x = -width; x <= width; x++) {
            const shape =
                (x * x) / (width * width) +
                (y * y) / (height * height);

            if (shape <= 1) {
                const rx =
                    cx + x * Math.cos(angle) -
                    y * Math.sin(angle);

                const ry =
                    cy + x * Math.sin(angle) +
                    y * Math.cos(angle);

                px(rx, ry, color);
            }
        }
    }

    // Tulang daun
    for (let i = -width + 1; i < width; i++) {
        const x = cx + i * Math.cos(angle);
        const y = cy + i * Math.sin(angle);

        px(x, y, C.green3);
    }
}

// Batang bunga
function stem(x1, y1, x2, y2) {
    const steps = Math.max(
        Math.abs(x2 - x1),
        Math.abs(y2 - y1)
    );

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;

        const x = Math.round(x1 + (x2 - x1) * t);
        const y = Math.round(y1 + (y2 - y1) * t);

        px(x, y, C.green, 2);

        if (x % 4 === 0) {
            px(x + 1, y, C.green2);
        }
    }
}

// Bunga matahari dengan kelopak berlapis
function sunflower(cx, cy, radius) {
    // Lapisan kelopak luar
    for (let y = -radius - 5; y <= radius + 5; y++) {
        for (let x = -radius - 5; x <= radius + 5; x++) {
            const d = Math.sqrt(x * x + y * y);
            const angle = Math.atan2(y, x);

            const wave =
                radius + 3 +
                2.7 * Math.cos(angle * 10);

            if (d <= wave && d >= radius * 0.48) {
                let color = C.gold;

                if (Math.cos(angle * 10) > 0.2) {
                    color = C.bright;
                }

                if (Math.sin(angle * 10) > 0.7) {
                    color = C.yellow;
                }

                if (d > radius + 2) {
                    color = C.orange;
                }

                px(cx + x, cy + y, color);
            }
        }
    }

    // Lapisan kelopak bagian dalam
    for (let y = -radius; y <= radius; y++) {
        for (let x = -radius; x <= radius; x++) {
            const d = Math.sqrt(x * x + y * y);

            if (d <= radius * 0.62) {
                px(cx + x, cy + y, C.brown);
            }
        }
    }

    // Tekstur biji bunga
    for (let y = -radius; y <= radius; y += 3) {
        for (let x = -radius; x <= radius; x += 3) {
            const d = Math.sqrt(x * x + y * y);

            if (d <= radius * 0.5) {
                const color =
                    (x + y) % 2 === 0
                    ? C.brown2
                    : C.brown3;

                px(cx + x, cy + y, color, 2);
            }
        }
    }

    // Sorotan bagian tengah
    px(cx - 3, cy - 3, "#A36A37", 2);
    px(cx + 3, cy - 1, "#A36A37", 2);
    px(cx - 1, cy + 3, "#8C512D", 2);
}

// Pembungkus kertas buket
function wrapper() {
    const polygon = [
        [19, 89],
        [101, 89],
        [83, 119],
        [72, 145],
        [48, 145],
        [37, 119]
    ];

    for (let y = 89; y <= 145; y++) {
        for (let x = 15; x <= 105; x++) {
            let inside = false;

            for (
                let i = 0, j = polygon.length - 1;
                i < polygon.length;
                j = i++
            ) {
                const xi = polygon[i][0];
                const yi = polygon[i][1];
                const xj = polygon[j][0];
                const yj = polygon[j][1];

                const intersect =
                    ((yi > y) !== (yj > y)) &&
                    (x < (xj - xi) * (y - yi) /
                    (yj - yi) + xi);

                if (intersect) inside = !inside;
            }

            if (inside) {
                let color = C.paper;

                if (x < 35) color = C.paper3;
                if (x > 78) color = C.paper2;

                px(x, y, color);
            }
        }
    }

    // Lipatan sisi kiri
    for (let y = 95; y < 132; y++) {
        const x = 35 + Math.floor((y - 95) * 0.3);
        px(x, y, C.paper4, 2);
    }

    // Lipatan sisi kanan
    for (let y = 95; y < 132; y++) {
        const x = 83 - Math.floor((y - 95) * 0.3);
        px(x, y, C.paper3, 2);
    }

    // Lipatan tengah
    for (let y = 104; y < 137; y += 3) {
        px(59, y, C.paper3, 2);
    }

    // Pita utama
    for (let y = 123; y < 131; y++) {
        px(48, y, C.ribbon, 25);
    }

    // Simpul pita
    px(54, 121, "#DA8860", 10);
    px(57, 123, C.ribbon, 5);

    // Ekor pita
    for (let y = 129; y < 145; y++) {
        px(52, y, C.ribbon, 4);
        px(70, y, C.ribbon, 4);
    }
}

// Membuat buket lengkap
function createBouquet() {
    pen.clearRect(0, 0, W, H);

    // Batang bunga
    const stems = [
        [23, 55, 38, 112],
        [36, 35, 42, 108],
        [58, 26, 58, 108],
        [84, 37, 77, 109],
        [98, 57, 82, 112],
        [28, 78, 43, 115],
        [48, 75, 51, 112],
        [72, 77, 69, 112],
        [91, 79, 79, 115]
    ];

    stems.forEach(s => {
        stem(s[2], s[3], s[0], s[1] + 6);
    });

    // Daun kiri
    leaf(33, 91, 12, 5, -0.5, C.green);
    leaf(42, 104, 11, 5, 0.5, C.green2);
    leaf(27, 108, 9, 4, -0.6, C.green);

    // Daun kanan
    leaf(85, 92, 12, 5, 0.5, C.green2);
    leaf(76, 104, 12, 5, -0.5, C.green);
    leaf(94, 108, 8, 4, 0.6, C.green2);

    // Daun tengah
    leaf(57, 98, 10, 5, -0.3, C.green);
    leaf(64, 108, 9, 4, 0.4, C.green2);

    // Kertas buket
    wrapper();

    // Bunga belakang
    sunflower(36, 35, 9);
    sunflower(58, 26, 10);
    sunflower(84, 37, 9);

    // Bunga lapisan tengah
    sunflower(23, 55, 9);
    sunflower(48, 59, 10);
    sunflower(73, 58, 10);
    sunflower(98, 57, 9);

    // Bunga lapisan depan
    sunflower(28, 78, 9);
    sunflower(48, 80, 10);
    sunflower(70, 79, 10);
    sunflower(91, 79, 9);
}

// Persiapkan urutan pixel dari bawah ke atas
let pixels = [];
let current = 0;
let animationFrame = null;

function preparePixels() {
    const image = pen.getImageData(0, 0, W, H);
    pixels = [];

    for (let y = H - 1; y >= 0; y--) {
        const row = [];

        for (let x = 0; x < W; x++) {
            const index = (y * W + x) * 4;

            if (image.data[index + 3] > 0) {
                row.push({
                    x,
                    y,
                    r: image.data[index],
                    g: image.data[index + 1],
                    b: image.data[index + 2],
                    a: image.data[index + 3]
                });
            }
        }

        // Acak urutan pixel pada setiap baris
        for (let i = row.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [row[i], row[j]] = [row[j], row[i]];
        }

        pixels.push(...row);
    }
}

// Animasi pembentukan pixel
function animate() {
    const batchSize = 20;

    for (
        let i = 0;
        i < batchSize && current < pixels.length;
        i++
    ) {
        const p = pixels[current];

        ctx.fillStyle =
            `rgba(${p.r},${p.g},${p.b},${p.a / 255})`;

        ctx.fillRect(p.x, p.y, 1, 1);

        current++;
    }

    if (current < pixels.length) {
        animationFrame = requestAnimationFrame(animate);
    } else {
        animationFrame = null;
    }
}

// Tombol replay
function replay() {
    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
    }

    ctx.clearRect(0, 0, W, H);
    current = 0;

    animationFrame = requestAnimationFrame(animate);
}

// Bintang background
function createStars() {
    const container = document.getElementById("stars");
    container.innerHTML = "";

    for (let i = 0; i < 65; i++) {
        const star = document.createElement("div");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(star);
    }
}

// PEMUTAR MUSIK OTOMATIS
function createMusicPlayer() {
    const audio = document.createElement("audio");

    audio.src = "music/golden-hour.mp3";
    audio.loop = true;
    audio.volume = 0.35;
    audio.preload = "auto";

    document.body.appendChild(audio);

    const button = document.createElement("button");

    button.id = "music-toggle";
    button.textContent = "♫ Tap for music";
    button.type = "button";
    button.setAttribute(
        "aria-label",
        "Nyalakan atau matikan musik"
    );

    Object.assign(button.style, {
        position: "fixed",
        right: "18px",
        bottom: "18px",
        zIndex: "20",
        padding: "11px 17px",
        borderRadius: "30px",
        border: "1px solid #b99a5c",
        background: "rgba(15, 12, 8, 0.88)",
        color: "#f5d99b",
        fontFamily: "Georgia, serif",
        fontSize: "13px",
        letterSpacing: "1px",
        cursor: "pointer",
        boxShadow: "0 0 15px rgba(255, 190, 90, 0.15)",
        backdropFilter: "blur(8px)"
    });

    document.body.appendChild(button);

    // Fungsi untuk memulai musik
    async function startMusic() {
        try {
            await audio.play();

            button.textContent = "♫ Music: ON";
            button.style.background = "rgba(95, 65, 25, 0.9)";

            return true;
        } catch (error) {
            button.textContent = "♫ Tap for music";

            console.log(
                "Browser memblokir autoplay. Ketuk layar untuk memulai musik.",
                error
            );

            return false;
        }
    }

    // Coba putar otomatis saat website dibuka
    startMusic();

    // Jika autoplay diblokir, musik dimulai setelah ketukan pertama
    document.addEventListener("pointerdown", function startAfterTap(event) {
        if (
            event.target === button ||
            button.contains(event.target)
        ) {
            return;
        }

        startMusic();
    }, { once: true });

    // Tombol ON/OFF
    button.addEventListener("click", async () => {
        if (audio.paused) {
            await startMusic();
        } else {
            audio.pause();

            button.textContent = "♫ Music: OFF";
            button.style.background = "rgba(15, 12, 8, 0.88)";
        }
    });

    // Memperbarui tampilan tombol
    audio.addEventListener("play", () => {
        button.textContent = "♫ Music: ON";
        button.style.background = "rgba(95, 65, 25, 0.9)";
    });

    audio.addEventListener("pause", () => {
        button.textContent = "♫ Music: OFF";
        button.style.background = "rgba(15, 12, 8, 0.88)";
    });
}

// Inisialisasi
createBouquet();
preparePixels();
createStars();
createMusicPlayer();
replay();

document.getElementById("replay").addEventListener(
    "click",
    replay
);
