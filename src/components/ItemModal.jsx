import "./ItemModal.css";

function ItemModal({ card, isOpen, onClose }) {
  if (!card) return null;

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`modal ${isOpen ? "modal_is-opened" : ""}`}
      onMouseDown={handleOverlayClick}
    >
      <div className="item-modal__content">
        <button
          type="button"
          className="item-modal__close"
          aria-label="Close preview"
          onClick={onClose}
        >
          ×
        </button>

        <img className="item-modal__image" src={card.link} alt={card.name} />

        <div className="item-modal__info">
          <h2 className="item-modal__title">{card.name}</h2>
          <p className="item-modal__weather">Weather: {card.weather}</p>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;
