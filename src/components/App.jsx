import Header from "./Header.jsx";
import Main from "./Main.jsx";
import Footer from "./Footer.jsx";
import { useState, useEffect } from "react";
import { getWeatherData, getWeatherCondition } from "../utils/weatherApi.js";
import { defaultClothingItems } from "../utils/clothingItems.js";

function App() {
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    getWeatherData()
      .then((data) => setWeatherData(data))
      .catch((error) => console.error(error));
  }, []);

  const city = weatherData?.name;
  const temperature = weatherData?.main?.temp;
  const weatherCondition =
    typeof temperature === "number" ? getWeatherCondition(temperature) : null;
  const filteredClothingItems = defaultClothingItems.filter((item) => {
    return item.weather === weatherCondition;
  });

  return (
    <div className="page">
      <Header city={city} />
      <Main temperature={temperature} clothingItems={filteredClothingItems} />
      <Footer />
    </div>
  );
}

export default App;
