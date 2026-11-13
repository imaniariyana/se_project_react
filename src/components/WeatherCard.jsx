import "./WeatherCard.css";

function WeatherCard({ temperature }) {
  return (
    <p className="weather-card">
      {typeof temperature === "number"
        ? `${Math.round(temperature)}°F`
        : "--°F"}
    </p>
  );
}

export default WeatherCard;
