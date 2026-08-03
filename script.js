let popped = 0;
const total = 12;

function show(id) {
    document.querySelectorAll(".screen").forEach(s => {
        s.classList.remove("active");
    });

    const page = document.getElementById(id);
    if (page) page.classList.add("active");

    window.scrollTo(0, 0);
}

function start() {
    show("game");
    createBalloons();
}

function createBalloons() {
    const area = document.getElementById("area");

    if (!area) return;

    area.innerHTML = "";
    popped = 0;

    document.getElementById("n").textContent = "0";

    for (let i = 0; i < total; i++) {
        const balloon = document.createElement("div");

        balloon.className = "balloon";
        balloon.innerHTML = "🎈";

        balloon.addEventListener("click", function () {
            if (balloon.classList.contains("popped")) return;

            balloon.classList.add("popped");
            balloon.style.visibility = "hidden";

            popped++;
            document.getElementById("n").textContent = popped;

            if (popped === total) {
                setTimeout(() => {
                    show("reveal");
                }, 700);
            }
        });

        area.appendChild(balloon);
    }
}

/* Birthday memories slideshow */

const photos = [
    "photos/photo1.jpg",
    "photos/photo2.jpg",
    "photos/photo3.jpg",
    "photos/photo4.jpg",
    "photos/photo5.jpg"
];

let currentPhoto = 0;

function startSlideshow() {
    const slide = document.getElementById("slide");

    if (!slide) return;

    slide.src = photos[currentPhoto];

    setInterval(() => {
        currentPhoto++;

        if (currentPhoto >= photos.length) {
            currentPhoto = 0;
        }

        slide.src = photos[currentPhoto];
    }, 2500);
}

document.addEventListener("DOMContentLoaded", function () {
    startSlideshow();
});