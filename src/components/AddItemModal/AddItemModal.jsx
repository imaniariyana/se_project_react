import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";

function AddItemModal({
  isOpen,
  onCloseModal,
  onAddItem,
  name,
  link,
  weather,
  setName,
  setLink,
  setWeather,
}) {
  function handleSubmit(event) {
    event.preventDefault();

    onAddItem(event);
  }

  return (
    <ModalWithForm
      title="New garment"
      name="add-garment"
      buttonText="Add garment"
      isOpen={isOpen}
      onClose={onCloseModal}
      onSubmit={handleSubmit}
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
  );
}

export default AddItemModal;
