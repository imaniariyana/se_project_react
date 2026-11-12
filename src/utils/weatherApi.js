import { latitude, longitude, APIkey } from "./constants.js";

function getWeatherData() {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=imperial&appid=${APIkey}`,
  ).then((res) => {
    if (res.ok) {
      return res.json();
    }

    throw new Error(`Error: ${res.status}`);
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
