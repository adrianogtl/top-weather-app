import getWeather from "./api.js";
import { displayWeather } from "./dom.js";

const cityEl = document.querySelector("#city");
cityEl.focus();

const formEl = document.querySelector("#form");
formEl.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = cityEl.value.trim();
  cityEl.value = "";

  const countryEl = document.querySelector("#country");
  const country = countryEl.value.trim();
  countryEl.value = "";

  if (!city || !country) {
    return;
  }

  const location = `${city}, ${country}`;
  const weather = await getWeather(location);
  if (weather) {
    displayWeather(weather);
  }
});
