var bulb = document.querySelector("#bulb");
var toggleBtn = document.querySelector("#toggleBtn");
var clickSound = document.querySelector("#clickSound");
var colorSelect = document.querySelector("#colorSelect");
var isOn = false;

// Default bulb color
var bulbColor = "yellow";
var bulbShadow = "orange";

// Change color when dropdown changes
colorSelect.addEventListener("change", function () {
    if (this.value === "yellow") {
        bulbColor = "yellow";
        bulbShadow = "orange";
    } else if (this.value === "red") {
        bulbColor = "red";
        bulbShadow = "darkred";
    } else if (this.value === "blue") {
        bulbColor = "deepskyblue";
        bulbShadow = "blue";
    } else if (this.value === "green") {
        bulbColor = "lime";
        bulbShadow = "darkgreen";
    } else if (this.value === "rainbow") {
        bulbColor = "transparent";
        bulbShadow = "white";
        bulb.style.background = "conic-gradient(red, yellow, green, blue, violet, red)";
    }

    if (this.value !== "rainbow") {
        bulb.style.background = bulbColor;
    }

    updateBulb();
});

toggleBtn.addEventListener("click", function () {
    clickSound.play();

    if (!isOn) {
        bulb.classList.add("glow");
        toggleBtn.textContent = "Turn OFF";
        isOn = true;
    } else {
        bulb.classList.remove("glow");
        bulb.style.background = "transparent";
        toggleBtn.textContent = "Turn ON";
        isOn = false;
    }
    updateBulb();
});

function updateBulb() {
    bulb.style.setProperty("--bulb-color", bulbColor);
    bulb.style.setProperty("--bulb-shadow", bulbShadow);

    if (isOn && colorSelect.value !== "rainbow") {
        bulb.style.background = bulbColor;
    }
}
