const completedSpells = {
    spell1: false,
    spell2: false,
    spell3: false,
    spell4: false
};

function updateProgress() {
    const completedCount = Object.values(completedSpells).filter(Boolean).length;
    const progressPercent = (completedCount / 4) * 100;

    document.getElementById("progressText").textContent = `${completedCount} of 4 spells completed`;
    document.getElementById("progressFill").style.width = `${progressPercent}%`;
}

function showFeedback(feedbackId, message, isSuccess) {
    const feedback = document.getElementById(feedbackId);
    feedback.textContent = message;
    feedback.className = isSuccess ? "feedback success" : "feedback error";
}

function castSpell1() {
    const prisonGate = document.getElementById("prisonGate");
    prisonGate.style.display = "none";

    completedSpells.spell1 = true;
    showFeedback("spell1Feedback", "Success: the iron gate vanished.", true);
    updateProgress();
}

function castSpell2() {
    const secretMessage = document.getElementById("secretMessage");
    secretMessage.innerHTML = "🗝️ Exit code: SYNTAX-9";
    secretMessage.style.color = "gold";

    completedSpells.spell2 = true;
    showFeedback("spell2Feedback", "Success: the secret scroll revealed the exit code.", true);
    updateProgress();
}

let doorSpellReady = false;

function toggleDoorState() {
    const corridorDoor = document.getElementById("corridorDoor");
    const doorStatus = document.getElementById("doorStatus");

    corridorDoor.classList.toggle("unlocked");

    if (corridorDoor.classList.contains("unlocked")) {
        corridorDoor.textContent = "🔓";
        doorStatus.textContent = "UNLOCKED - You may pass";
    } else {
        corridorDoor.textContent = "🔒";
        doorStatus.textContent = "LOCKED";
    }
}

function castSpell3() {
    if (!doorSpellReady) {
        const corridorDoor = document.getElementById("corridorDoor");

        corridorDoor.addEventListener("click", toggleDoorState);
        corridorDoor.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleDoorState();
            }
        });

        doorSpellReady = true;
    }

    completedSpells.spell3 = true;
    showFeedback("spell3Feedback", "Success: click the door to lock and unlock it.", true);
    updateProgress();
}

async function summonMap() {
    const mapContainer = document.getElementById("mapContainer");

    mapContainer.textContent = "⏳ Summoning from the ethereal library...";
    mapContainer.classList.add("loading");

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");

        if (!response.ok) {
            throw new Error("The ancient map could not be fetched.");
        }

        const data = await response.json();
        mapContainer.classList.remove("loading");
        mapContainer.textContent = `📜 Ancient wisdom: ${data.setup} ... ${data.punchline}`;

        completedSpells.spell4 = true;
        showFeedback("spell4Feedback", "Success: the ancient map has been summoned.", true);
        updateProgress();
    } catch (error) {
        mapContainer.classList.remove("loading");
        mapContainer.textContent = "❌ The ethereal library is unreachable right now.";
        showFeedback("spell4Feedback", "Spell IV handled the error with try/catch.", false);
    }
}

document.getElementById("castSpell1").addEventListener("click", castSpell1);
document.getElementById("castSpell2").addEventListener("click", castSpell2);
document.getElementById("castSpell3").addEventListener("click", castSpell3);

updateProgress();
summonMap();
