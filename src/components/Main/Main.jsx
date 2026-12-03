import { useContext } from "react";
import WeatherCard from "../WeatherCard/WeatherCard.jsx";
import ItemCard from "../ItemCard/ItemCard.jsx";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnitContext.js";
import "./Main.css";

function Main({ weatherData, clothingItems, onCardClick, onDelete }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);

  const temperature = weatherData?.temperature?.[currentTemperatureUnit];

  return (
    <main>
      <WeatherCard weatherData={weatherData} />

      <h2 className="main__title">
        Today is{" "}
        {typeof temperature === "number"
          ? `${temperature}°${currentTemperatureUnit}`
          : `--°${currentTemperatureUnit}`}{" "}
        / You may want to wear:
      </h2>

      <ul className="card__list">
        {clothingItems.map((item) => (
          <ItemCard key={item.id} item={item} onCardClick={onCardClick} />
        ))}
      </ul>
    </main>
  );
}

export default Main;
