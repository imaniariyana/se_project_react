import WeatherCard from "./WeatherCard.jsx";
import ItemCard from "./ItemCard.jsx";

function Main({ temperature, clothingItems }) {
  return (
    <main>
      <h2>Today's Weather</h2>
      <WeatherCard temperature={temperature} />
      <ul>
        {clothingItems.map((item) => (
          <ItemCard key={item._id} item={item} />
        ))}
      </ul>
    </main>
  );
}

export default Main;
