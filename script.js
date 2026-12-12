"use strict";

// Get HTML elements
const heroStatus = document.getElementById("heroStatus");
const powerText = document.getElementById("powerText");
const powerFill = document.getElementById("powerFill");
const message = document.getElementById("message");

const deployBtn = document.getElementById("deployBtn");
const surgeBtn = document.getElementById("surgeBtn");
const resetBtn = document.getElementById("resetBtn");

// Store the hero's current power
let power = 100;

// Update the power meter
function updatePower() {
    powerText.textContent = power + "%";
    powerFill.style.width = power + "%";

    if (power > 50) {
        powerFill.style.backgroundColor = "#22c55e";
    } else if (power > 20) {
        powerFill.style.backgroundColor = "#f59e0b";
    } else {
        powerFill.style.backgroundColor = "#ef4444";
    }
}

// Deploy the hero to battle
deployBtn.addEventListener("click", function () {
    if (power <= 0) {
        heroStatus.textContent = "Status: Out of energy";
        message.textContent = "Recharge your hero before battle!";
        return;
    }

    heroStatus.textContent = "Status: Fighting crime!";
    message.textContent = "Spider-Hero is protecting the city!";
    power = Math.max(0, power - 20);

    updatePower();

    if (power === 0) {
        heroStatus.textContent = "Status: Out of energy";
        message.textContent = "Your hero needs to recharge!";
    }
});

// Increase the hero's power
surgeBtn.addEventListener("click", function () {
    if (power === 100) {
        message.textContent = "Power is already at maximum!";
        return;
    }

    power = Math.min(100, power + 30);

    heroStatus.textContent = "Status: Powering up!";
    message.textContent = "Power surge activated!";

    updatePower();
});

// Reset the hero
resetBtn.addEventListener("click", function () {
    power = 100;

    heroStatus.textContent = "Status: Resting at base";
    message.textContent = "Your hero is ready for action!";

    updatePower();
});

// Set the initial power meter
updatePower();
