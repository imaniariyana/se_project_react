import Header from "../Header/Header.jsx";
import Main from "../Main/Main.jsx";
import Footer from "../Footer/Footer.jsx";
import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";
import ItemModal from "../ItemModal/ItemModal.jsx";
import { useState, useEffect } from "react";
import { getWeatherData, getWeatherCondition } from "../../utils/weatherApi.js";
import { getItems, createItem, deleteItem } from "../../utils/api.js";
import CurrentTemperatureUnitContext from "../../contexts/CurrentTemperatureUnitContext.js";
import { Routes, Route } from "react-router-dom";
import Profile from "../Profile/Profile.jsx";
import "./App.css";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [clothingItems, setClothingItems] = useState([]);
  const [currentTemperatureUnit, setCurrentTemperatureUnit] = useState("F");

  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [weather, setWeather] = useState("");
  const [apiError, setApiError] = useState("");

  function handleToggleSwitchChange() {
    currentTemperatureUnit === "F"
      ? setCurrentTemperatureUnit("C")
      : setCurrentTemperatureUnit("F");
  }

  useEffect(() => {
    getWeatherData()
      .then((data) => setWeatherData(data))
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    getItems()
      .then((items) => setClothingItems(items))
      .catch((error) => {
        console.error(error);
        setApiError("Unable to load clothing items.");
      });
  }, []);

  const city = weatherData?.name;
  const temperature = weatherData?.main?.temp;

  const weatherCondition =
    typeof temperature === "number" ? getWeatherCondition(temperature) : null;

  const filteredClothingItems = weatherCondition
    ? clothingItems.filter((item) => item.weather === weatherCondition)
    : clothingItems;

  function handleAddClick() {
    setActiveModal("add-garment");
  }

  function handleCardClick(card) {
    setSelectedCard(card);
    setActiveModal("preview");
  }

  function handleDeleteItem(id) {
    deleteItem(id)
      .then(() => {
        setClothingItems((previousItems) =>
          previousItems.filter((item) => item.id !== id),
        );
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function handleCloseModal() {
    setActiveModal("");
    setName("");
    setLink("");
    setWeather("");
    setSelectedCard(null);
  }

  function handleAddGarment(event) {
    event.preventDefault();

    const newGarment = {
      name: name.trim(),
      link: link.trim(),
      weather,
    };

    createItem(newGarment)
      .then((newItem) => {
        setClothingItems((previousItems) => [newItem, ...previousItems]);
        handleCloseModal();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  useEffect(() => {
    if (!activeModal) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setActiveModal("");
        setSelectedCard(null);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeModal]);

  return (
    <div className="page">
      <CurrentTemperatureUnitContext.Provider
        value={{
          currentTemperatureUnit,
          handleToggleSwitchChange,
        }}
      >
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header city={city} onAddClick={handleAddClick} />

                <Main
                  weatherData={weatherData}
                  clothingItems={filteredClothingItems}
                  onCardClick={handleCardClick}
                />

                <Footer />
              </>
            }
          />

          <Route
            path="/profile"
            element={
              <>
                <Header city={city} onAddClick={handleAddClick} />

                <Profile
                  clothingItems={clothingItems}
                  onCardClick={handleCardClick}
                  onAddClick={handleAddClick}
                />

                <Footer />
              </>
            }
          />
        </Routes>

        <ModalWithForm
          title="New garment"
          name="add-garment"
          buttonText="Add garment"
          isOpen={activeModal === "add-garment"}
          onClose={handleCloseModal}
          onSubmit={handleAddGarment}
        >
          <label className="modal__label">
            Name
            <input
              className="modal__input"
              type="text"
              name="name"
              placeholder="Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>

          <label className="modal__label">
            Image
            <input
              className="modal__input"
              type="url"
              name="link"
              placeholder="Image URL"
              value={link}
              onChange={(event) => setLink(event.target.value)}
              required
            />
          </label>

          <fieldset className="modal__fieldset">
            <legend className="modal__legend">Select the weather type:</legend>

            {["hot", "warm", "cold"].map((weatherOption) => (
              <label className="modal__radio-label" key={weatherOption}>
                <input
                  type="radio"
                  name="weather"
                  value={weatherOption}
                  checked={weather === weatherOption}
                  onChange={(event) => setWeather(event.target.value)}
                  required
                />

                {weatherOption.charAt(0).toUpperCase() + weatherOption.slice(1)}
              </label>
            ))}
          </fieldset>
        </ModalWithForm>

        <ItemModal
          isOpen={activeModal === "preview"}
          card={selectedCard}
          onClose={handleCloseModal}
          onDelete={handleDeleteItem}
        />
      </CurrentTemperatureUnitContext.Provider>
    </div>
  );
}

export default App;
