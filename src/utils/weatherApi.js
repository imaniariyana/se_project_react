import { latitude, longitude, apiKey } from "./constants.js";
import { checkResponse } from "./api.js";

function getWeatherData() {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=${apiKey}`,
  )
    .then(checkResponse)
    .then((data) => {
      data.temperature = {
        F: data.main.temp,
        C: Math.round(((data.main.temp - 32) * 5) / 9),
      };

      return data;
    });
}

function getWeatherCondition(temperature) {
  if (temperature < 66) {
    return "cold";
  } else if (temperature < 86) {
    return "warm";
  } else {
    return "hot";
  }
}

export { getWeatherData, getWeatherCondition };
