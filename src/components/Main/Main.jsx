import WeatherCard from "../WeatherCard/WeatherCard.jsx";
import ItemCard from "../ItemCard/ItemCard.jsx";
import "./Main.css";

function Main({ temperature, clothingItems, onCardClick }) {
  return (
    <main>
      <WeatherCard temperature={temperature} />
      <h2 className="main__title">
        Today is{" "}
        {typeof temperature === "number"
          ? `${Math.round(temperature)}°F`
          : "--°F"}{" "}
        / You may want to wear:
      </h2>
      <ul className="card__list">
        {clothingItems.map((item) => (
          <ItemCard key={item._id} item={item} onCardClick={onCardClick} />
        ))}
      </ul>
    </main>
  );
}

export default Main;
