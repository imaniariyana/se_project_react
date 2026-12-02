import Header from "../Header/Header.jsx";
import Main from "../Main/Main.jsx";
import Footer from "../Footer/Footer.jsx";
import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";
import ItemModal from "../ItemModal/ItemModal.jsx";
import { useState, useEffect } from "react";
import { getWeatherData, getWeatherCondition } from "../../utils/weatherApi.js";
import { defaultClothingItems } from "../../utils/clothingItems.js";
import "./App.css";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState(null);
  const [clothingItems, setClothingItems] = useState(defaultClothingItems);

  useEffect(() => {
    getWeatherData()
      .then((data) => setWeatherData(data))
      .catch((error) => console.error(error));
  }, []);

  const city = weatherData?.name;
  const temperature = weatherData?.main?.temp;

  const weatherCondition =
    typeof temperature === "number" ? getWeatherCondition(temperature) : null;

  const filteredClothingItems = weatherCondition
    ? defaultClothingItems.filter((item) => item.weather === weatherCondition)
    : defaultClothingItems;

  function handleAddClick() {
    setActiveModal("add-garment");
  }

  function handleCardClick(card) {
    setSelectedCard(card);
    setActiveModal("preview");
  }

  function handleCloseModal() {
    setActiveModal("");
  }

  function handleAddGarment(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newGarment = {
      _id: crypto.randomUUID(),
      name: formData.get("name").trim(),
      link: formData.get("link").trim(),
      weather: formData.get("weather"),
    };

    setClothingItems((previousItems) => [newGarment, ...previousItems]);

    form.reset();
    handleCloseModal();
  }

  useEffect(() => {
    if (!activeModal) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setActiveModal("");
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [activeModal]);

  return (
    <div className="page">
      <Header city={city} onAddClick={handleAddClick} />

      <Main
        temperature={temperature}
        clothingItems={filteredClothingItems}
        onCardClick={handleCardClick}
      />

      <Footer />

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
            required
          />
        </label>

        <fieldset className="modal__fieldset">
          <legend className="modal__legend">Select the weather type:</legend>

          {["hot", "warm", "cold"].map((weather) => (
            <label className="modal__radio-label" key={weather}>
              <input type="radio" name="weather" value={weather} required />
              {weather.charAt(0).toUpperCase() + weather.slice(1)}
            </label>
          ))}
        </fieldset>
      </ModalWithForm>

      <ItemModal
        isOpen={activeModal === "preview"}
        card={selectedCard}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
