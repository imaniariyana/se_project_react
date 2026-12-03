import { useContext } from "react";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnitContext.js";
import "./WeatherCard.css";

function WeatherCard({ weatherData }) {
  const { currentTemperatureUnit } = useContext(
    CurrentTemperatureUnitContext
  );

  const temperature = weatherData?.temperature?.[currentTemperatureUnit];

  return (
    <p className="weather-card">
      {typeof temperature === "number"
        ? `${temperature}°${currentTemperatureUnit}`
        : `--°${currentTemperatureUnit}`}
    </p>
  );
}

export default WeatherCard;