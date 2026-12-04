import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";
import useForm from "../../hooks/useForm.js";

function AddItemModal({ isOpen, onCloseModal, onAddItem }) {
  const { values, handleChange } = useForm({
    name: "",
    link: "",
    weather: "",
  });

  function handleSubmit(event) {
    event.preventDefault();

    onAddItem(event, values);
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
          value={values.name}
          onChange={handleChange}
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
          value={values.link}
          onChange={handleChange}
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
              checked={values.weather === weatherOption}
              onChange={handleChange}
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
