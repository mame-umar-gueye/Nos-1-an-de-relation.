// 1. COMPTE À REBOURS
const startDate = new Date("2025-08-28T00:00:00");

function updateTimer() {
    const now = new Date();
    
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }
    if (hours < 0) {
        hours += 24;
        days--;
    }
    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }
    if (months < 0) {
        months += 12;
        years--;
    }

    document.getElementById("years").textContent = String(years).padStart(2, '0');
    document.getElementById("months").textContent = String(months).padStart(2, '0');
    document.getElementById("days").textContent = String(days).padStart(2, '0');
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
}

setInterval(updateTimer, 1000);
updateTimer();

// 2. BOUTON D'AMOUR & CŒURS FLOTTANTS
const loveButton = document.getElementById("love-button");
const loveText = document.getElementById("love-text");

const messagesAmour = [
    "Mon bébé 🥹",
    "C'est toi que j'ai choisie sur les 4 milliards de femmes sur terre 👑",
    "À mes yeux y'a pas une autre femme qui pourra me rendre heureux comme tu le fais 😍",
    "Mon amour, en t'ayant dans ma vie Dieu m'a tout donné ✨",
    "À nos futurs enfants et à notre belle vie ensemble 👨‍👩‍👧‍👦",
    "Je t'aime plus que les mots ne peuvent le dire 💖",
    "Têtue, mais tellement irrésistible 😜"
];

if (loveButton && loveText) {
    loveButton.addEventListener("click", (e) => {
        const randomIndex = Math.floor(Math.random() * messagesAmour.length);
        loveText.innerHTML = messagesAmour[randomIndex] + ' <span><i class="fa-solid fa-heart"></i></span>';

        for (let i = 0; i < 5; i++) {
            const offsetX = (Math.random() - 0.5) * 100;
            const offsetY = (Math.random() - 0.5) * 50;
            createFloatingHeart(e.clientX + offsetX, e.clientY + offsetY);
        }
    });
}

function createFloatingHeart(x, y) {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerHTML = '<i class="fa-solid fa-heart"></i>';
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1200);
}

// 3. GESTION DU COFFRE-FORT & GALERIE POLAROÏD
document.addEventListener("DOMContentLoaded", () => {
    // --- Logique Enveloppe & Coffre-fort ---
    const envelopeBox = document.getElementById("envelope-box");
    const padlockBox = document.getElementById("padlock-box");
    const poemeContent = document.getElementById("poeme-content");
    const unlockBtn = document.getElementById("unlock-btn");
    const codeInput = document.getElementById("secret-code");
    const errorMsg = document.getElementById("error-msg");
    const lockIcon = document.getElementById("lock-icon");

    // Code secret du coffre
    const MOT_DE_PASSE = "365"; 

    if (envelopeBox && padlockBox && poemeContent) {
        // Clic sur l'enveloppe -> affiche le coffre
        envelopeBox.addEventListener("click", () => {
            envelopeBox.style.transform = "scale(0.9)";
            envelopeBox.style.opacity = "0";

            setTimeout(() => {
                envelopeBox.style.display = "none";
                padlockBox.classList.remove("hidden-padlock");
                padlockBox.classList.add("show-padlock");
                padlockBox.scrollIntoView({ behavior: "smooth" });
            }, 400);
        });

        // Vérification du code secret
        const verifierCode = () => {
            const userInput = codeInput.value.trim();

            if (userInput === MOT_DE_PASSE) {
                lockIcon.classList.remove("fa-lock");
                lockIcon.classList.add("fa-lock-open");
                errorMsg.textContent = "";

                setTimeout(() => {
                    padlockBox.style.transform = "scale(0.9)";
                    padlockBox.style.opacity = "0";

                    setTimeout(() => {
                        padlockBox.style.display = "none";
                        poemeContent.classList.remove("hidden-poem");
                        poemeContent.classList.add("show-poem");
                        poemeContent.scrollIntoView({ behavior: "smooth" });
                    }, 400);
                }, 500);
            } else {
                errorMsg.textContent = "Code incorrect, réessaie mon amour ! 🔐";
                codeInput.value = "";
                padlockBox.classList.add("shake-animation");

                setTimeout(() => {
                    padlockBox.classList.remove("shake-animation");
                }, 400);
            }
        };

        if (unlockBtn) unlockBtn.addEventListener("click", verifierCode);
        if (codeInput) {
            codeInput.addEventListener("keypress", (e) => {
                if (e.key === "Enter") verifierCode();
            });
        }
    }

    // --- Logique Galerie Polaroïd Interactive ---
    const stack = document.getElementById("polaroid-stack");
    if (!stack) return;

    const images = Array.from(stack.querySelectorAll("img"));
    if (images.length === 0) return;

    stack.innerHTML = "";
    let maxZIndex = images.length;

    images.forEach((img, index) => {
        const polaroid = document.createElement("div");
        polaroid.classList.add("polaroid");

        const randomRotation = Math.floor(Math.random() * 16) - 8;
        polaroid.style.setProperty("--rot", `${randomRotation}deg`);
        polaroid.style.transform = `rotate(${randomRotation}deg)`;
        polaroid.style.zIndex = maxZIndex - index;

        polaroid.appendChild(img);
        stack.appendChild(polaroid);

        polaroid.addEventListener("click", function() {
            const currentZ = parseInt(this.style.zIndex);
            if (currentZ !== maxZIndex) return;

            this.classList.add("fly-away");

            setTimeout(() => {
                this.classList.remove("fly-away");

                const allPolaroids = stack.querySelectorAll(".polaroid");
                allPolaroids.forEach(p => {
                    let z = parseInt(p.style.zIndex);
                    p.style.zIndex = z + 1;
                });

                this.style.zIndex = 1;
            }, 500);
        });
    });
});