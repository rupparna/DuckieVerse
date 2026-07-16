const hatchBtn = document.getElementById("hatchBtn");
const overlay = document.querySelector(".egg-overlay");
const egg = document.getElementById("egg");

let clicks = 0;

hatchBtn.addEventListener("click", () => {

    overlay.classList.add("show");

});

egg.addEventListener("click", () => {

    clicks++;

    egg.classList.remove("wiggle");
    void egg.offsetWidth;
    egg.classList.add("wiggle");

    if (clicks === 1) {

        egg.classList.add("crack1");

    }

    if (clicks === 2) {

        egg.classList.remove("crack1");
        egg.classList.add("crack2");

    }

    if (clicks >= 3) {

        hatchDuck();

    }

});

const firstNames = [

    "Sir",
    "Captain",
    "Professor",
    "Princess",
    "Lord",
    "Agent",
    "Doctor",
    "Baby",
    "King",
    "Queen",
    "Tiny",
    "General",
    "Cosmic",
    "Golden",
    "Sleepy"

];

const lastNames = [

    "Quackers",
    "McDuck",
    "Breadsworth",
    "Featherson",
    "Puddles",
    "Fluff",
    "Waddles",
    "Quackington",
    "Von Duck",
    "Splash",
    "Nugget",
    "Eggbert",
    "Floof",
    "Beakster",
    "Bubble"

];

const titles = [

    "The Bread Guardian 🍞",
    "Professional Pond Sleeper 😴",
    "CEO of Quacking 🦆",
    "Destroyer of Breadcrumbs",
    "Professional Floater",
    "Master of Tiny Hats",
    "Pond Explorer",
    "Snack Inspector",
    "Rubber Duck Champion",
    "Certified Cute Bean",
    "King of Splashes",
    "The Floating Potato"

];

const hats = [

    "top-hat.svg",
    "crown.svg",
    "jewel-crown.svg"

];

const glasses = [

    "glasses.svg",
    "sunglass.svg"

];

function hatchDuck() {

    overlay.classList.remove("show");

    document.querySelector(".duck-display").style.display = "block";

    clicks = 0;

    egg.classList.remove("crack1");
    egg.classList.remove("crack2");

    const randomHat =
        hats[Math.floor(Math.random() * hats.length)];

    document.querySelector(".hat").src =
        "assets/svg/" + randomHat;

    const randomGlasses =
        glasses[Math.floor(Math.random() * glasses.length)];

    document.querySelector(".glasses").src =
        "assets/svg/" + randomGlasses;

    const randomName =
        firstNames[Math.floor(Math.random() * firstNames.length)]
        + " " +
        lastNames[Math.floor(Math.random() * lastNames.length)];

    document.getElementById("duckName").textContent = randomName;

    const randomTitle =
        titles[Math.floor(Math.random() * titles.length)];

    document.getElementById("duckTitle").textContent = randomTitle;

    document.querySelector(".duck-card").style.display = "block";

}