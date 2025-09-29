import getWeather from "./api.js";

const formEl = document.querySelector("#form");
formEl.addEventListener("submit", async (e) => {
  e.preventDefault();

  const cityEl = document.querySelector("#city");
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
  console.log(weather);
});
