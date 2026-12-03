// 953261 Lab 3 — the page. This file runs in the BROWSER only (open http://localhost:3000).
// type="module" in index.html means: it can import, and it runs after the HTML is ready.
// Open DevTools (F12): Console shows your errors, Network shows every fetch.
import { getPageData, getWeather } from "/src/api.js";
import { menuList, filterMenu } from "/src/render.js";

// Find the elements once. querySelector returns null if nothing matches: check the id in index.html.
const shopName = document.querySelector("#shop-name");
const shopInfo = document.querySelector("#shop-info");
const status = document.querySelector("#status");
const list = document.querySelector("#menu");
const buttons = document.querySelectorAll(".filters button");
const weather = document.querySelector("#weather");

let menu = []; // filled after the fetch, used again by every click

// Given: draw the cards for one category
function showMenu(category) {
  list.innerHTML = menuList(filterMenu(menu, category));
}

async function start() {
  // TODO 1 — put "Loading menu…" in the status element (textContent)
  status.textContent = "Loading menu…";

  try {
    // 2
    const { shop, menu: menuItems } = await getPageData();

    shopName.textContent = shop.name;

    shopInfo.textContent =
      `Nimman, Chiang Mai · open 08:00 – 18:00 · ${shop.message}`;

    menu = menuItems;

    showMenu("all");

    status.textContent = "";

  } catch (err) {
    // 3
    status.textContent =
      "Sorry, the menu could not be loaded (HTTP 500). Please try again later.";

    status.classList.add("error");
  }
}

// TODO 4 — for every button: when it is clicked, showMenu(button.dataset.category)
//   Extra: move the "active" class to the clicked button.

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    showMenu(button.dataset.category);

    buttons.forEach((otherButton) => {
      otherButton.classList.toggle("active", otherButton === button);
    });
  });
});


// TODO 5 (Part D, solo) — the weather box: await getWeather() and put one line of text in #weather.
//   If it fails (no internet), show "Weather is not available right now." — the menu must still work.

async function loadWeather() {
  try {
  const data = await getWeather();

  weather.textContent =
  `Chiang Mai now: ${data.temperature} °C · humidity ${data.humidity}% · updated ${data.time.slice(11, 16)}`;
  } catch (error) {
    weather.textContent = "Weather is not available right now.";
  }
}

loadWeather();

start();
