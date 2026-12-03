import Avatar from "../../assets/avatar.svg";
import ItemCard from "../ItemCard/ItemCard.jsx";
import "./Profile.css";

function Profile({ clothingItems, onCardClick, onAddClick }) {
  return (
    <main className="profile">
      <section className="profile__info">
        <h1 className="profile__name">Terrence Tedegne</h1>

        <img className="profile__avatar" src={Avatar} alt="Terrence Tedegne" />
      </section>

      <section className="profile__clothes">
        <div className="profile__header">
          <h2 className="profile__title">Your items</h2>

          <button
            type="button"
            className="profile__add-button"
            onClick={onAddClick}
          >
            + Add new
          </button>
        </div>

        <ul className="card__list">
          {clothingItems.map((item) => (
            <ItemCard key={item.id} item={item} onCardClick={onCardClick} />
          ))}
        </ul>
      </section>
    </main>
  );
}

export default Profile;
