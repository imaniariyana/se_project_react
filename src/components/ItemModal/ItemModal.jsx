
import { useState } from "react";
import "./ItemModal.css";

function ItemModal({ card, isOpen, onClose, onDelete }) {
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  if (!card) return null;

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
      setIsConfirmingDelete(false);
    }
  }

  function handleClose() {
    onClose();
    setIsConfirmingDelete(false);
  }

  function handleDeleteClick() {
    setIsConfirmingDelete(true);
  }

  function handleConfirmDelete() {
    onDelete(card._id)
      .then(() => {
        setIsConfirmingDelete(false);
        onClose();
      })
      .catch((error) => {
        console.error(error);
      });
  }

  return (
    <div
      className={`modal ${isOpen ? "modal_is-opened" : ""}`}
      onMouseDown={handleOverlayClick}
    >
      <div
        className={`item-modal__content ${
          isConfirmingDelete ? "item-modal__content_confirmation" : ""
        }`}
      >
        <button
          type="button"
          className="item-modal__close"
          aria-label="Close preview"
          onClick={handleClose}
        >
          ×
        </button>

        {!isConfirmingDelete ? (
          <>
            <img
              className="item-modal__image"
              src={card.link}
              alt={card.name}
            />

            <div className="item-modal__info">
              <h2 className="item-modal__title">{card.name}</h2>

              <p className="item-modal__weather">
                Weather: {card.weather}
              </p>

              <button
                type="button"
                className="item-modal__delete"
                onClick={handleDeleteClick}
              >
                Delete item
              </button>
            </div>
          </>
        ) : (
          <div className="item-modal__confirmation">
            <h2 className="item-modal__confirmation-title">
              Are you sure you want to delete this item?
            </h2>

            <p className="item-modal__confirmation-text">
              This action is irreversible.
            </p>

            <button
              type="button"
              className="item-modal__confirm-delete"
              onClick={handleConfirmDelete}
            >
              Yes, delete item
            </button>

            <button
              type="button"
              className="item-modal__cancel"
              onClick={() => setIsConfirmingDelete(false)}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ItemModal;
