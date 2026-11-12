function WeatherCard({ temperature }) {
  return (
    <p>
      {typeof temperature === "number"
        ? `${Math.round(temperature)}°F`
        : "--°F"}
    </p>
  );
}

export default WeatherCard;
