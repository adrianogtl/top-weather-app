import { displayError } from "./dom.js";

async function fetchData(location) {
  const API_KEY = "L58VB887Q64RABW74YJCD6JCU";
  try {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=metric&key=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw Error();
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw Error();
  }
}

export default async function getWeather(location) {
  try {
    const data = await fetchData(location);
    const resolvedAddress = data.resolvedAddress;

    const weather = {
      location: {
        city: resolvedAddress.split(",")[0],
        country: resolvedAddress.split(",").at(-1),
      },
      currentConditions: {
        temp: data?.currentConditions?.temp,
        feelslike: data?.currentConditions?.feelslike,
        humidity: data?.currentConditions?.humidity,
        windspeed: data?.currentConditions?.windspeed,
        conditions: data?.currentConditions?.conditions,
        icon: data?.currentConditions?.icon,
      },
      forecast: {
        today: {
          date: data?.days[0]?.datetime,
          icon: data?.days[0]?.icon,
          tempmax: data?.days[0]?.tempmax,
          tempmin: data?.days[0]?.tempmin,
        },
        tomorrow: {
          date: data?.days[1]?.datetime,
          icon: data?.days[1]?.icon,
          tempmax: data?.days[1]?.tempmax,
          tempmin: data?.days[1]?.tempmin,
        },
      },
      time_zone: data?.tzoffset,
    };

    return weather;
  } catch (error) {
    displayError();
  }
}
