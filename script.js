
const introScreen = document.getElementById("introScreen");
const wishScreen = document.getElementById("wishScreen");

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const replayButton = document.getElementById("replayButton");

const clickText = document.getElementById("clickText");

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let confettiPieces = [];
let animationFrame;


// Canvas size

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// Create background stars

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 45; i++) {

    const star = document.createElement("span");

    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = "2px";
    star.style.height = "2px";
    star.style.borderRadius = "50%";
    star.style.background = "#fff";
    star.style.opacity = Math.random() * 0.8;
    star.style.animation = `twinkle ${2 + Math.random() * 3}s infinite alternate`;

    starsContainer.appendChild(star);
}


// Envelope opening

let opened = false;

function openSurprise() {

    if (opened) return;

    opened = true;

    envelope.classList.add("open");

    clickText.textContent = "Your little surprise is opening... ♡";

    openButton.disabled = true;

    setTimeout(() => {

        introScreen.classList.add("hidden");
        wishScreen.classList.remove("hidden");

        celebrate();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1100);
}

openButton.addEventListener("click", openSurprise);

envelope.addEventListener("click", openSurprise);


// Confetti celebration

function celebrate() {

    cancelAnimationFrame(animationFrame);

    confettiPieces = [];

    const colors = [
        "#f5ce83",
        "#f6a9cb",
        "#ffffff",
        "#b9a0ff",
        "#e8a5d1"
    ];

    for (let i = 0; i < 130; i++) {

        confettiPieces.push({

            x: Math.random() * window.innerWidth,
            y: -Math.random() * window.innerHeight,

            size: 4 + Math.random() * 6,

            speed: 2 + Math.random() * 4,

            drift: (Math.random() - 0.5) * 3,

            rotation: Math.random() * 360,

            spin: (Math.random() - 0.5) * 8,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });
    }

    function animateConfetti() {

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        confettiPieces.forEach(piece => {

            piece.y += piece.speed;
            piece.x += piece.drift;
            piece.rotation += piece.spin;

            ctx.save();

            ctx.translate(piece.x, piece.y);

            ctx.rotate(piece.rotation * Math.PI / 180);

            ctx.fillStyle = piece.color;

            ctx.fillRect(
                -piece.size / 2,
                -piece.size / 2,
                piece.size,
                piece.size * 1.7
            );

            ctx.restore();

        });

        confettiPieces = confettiPieces.filter(
            piece => piece.y < window.innerHeight + 20
        );

        if (confettiPieces.length > 0) {

            animationFrame = requestAnimationFrame(
                animateConfetti
            );

        } else {

            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

        }
    }

    animateConfetti();
}


// Replay surprise

replayButton.addEventListener("click", () => {

    cancelAnimationFrame(animationFrame);

    confettiPieces = [];

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    wishScreen.classList.add("hidden");

    introScreen.classList.remove("hidden");

    envelope.classList.remove("open");

    openButton.disabled = false;

    clickText.textContent =
        "Tap the envelope to open your surprise";

    opened = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
