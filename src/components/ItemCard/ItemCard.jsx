
import "./ItemCard.css";

function ItemCard({ item, onCardClick }) {
  return (
    <li className="card">
      <p className="card__title">{item.name}</p>
      <button
        type="button"
        className="card__button"
        onClick={() => onCardClick(item)}
        aria-label={`View ${item.name}`}
      >
        <img
          className="card__image"
          src={item.link}
          alt={item.name}
        />
      </button>
    </li>
  );
}

export default ItemCard;

