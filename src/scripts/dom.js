export function displayWeather(weather) {
  const location = `${weather?.location?.city}, ${weather?.location?.country}`;
  const title = document.querySelector("#title");
  title.textContent = location;
  const result = document.querySelector("#result");
  result.innerHTML = `
  <h1></h1>
    <div id="current-weather" class="current-weather">
      <div>
        <p class="bold">${weather?.currentConditions?.temp} ºC</p>
        <p>Feels like
          <span class="bold">${weather?.currentConditions?.feelslike} ºC</span>
        </p>
      </div>
      <div>
        <p"bold">Humidity 
          <span class="bold">${weather?.currentConditions?.humidity} %</span>
        </p>
        <p>Wind Speed 
          <span class="bold">${weather?.currentConditions?.windspeed} km/h</span>
        </p>
      </div>
    </div>
    <div class="forecast">
      <div id="today" class="today">
        <span>${weather?.forecast?.today.date}</span>
        <p class="bold greater">${weather?.forecast?.today.tempmax} ºC</p>
        <p class="bold">${weather?.forecast?.today.tempmin} ºC</p>
      </div>
      <div id="tomorrow" class="tomorrow">
        <span>${weather?.forecast?.tomorrow.date}</span>
        <p class="bold greater">${weather?.forecast?.tomorrow.tempmax} ºC</p>
        <p class="bold">${weather?.forecast?.tomorrow.tempmin} ºC</p>
      </div>
    </div>
  `;
}

export function displayError() {
  const result = document.querySelector("#result");
  result.innerHTML = `<p class="error">City not found. Please try another city or try again later.</p>`;
}
