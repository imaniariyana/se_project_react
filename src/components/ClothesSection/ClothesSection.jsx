import ItemCard from "../ItemCard/ItemCard.jsx";

function ClothesSection({ clothingItems, onCardClick, onAddClick }) {
  console.log("Profile clothing items:", clothingItems);

  return (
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
        {clothingItems && clothingItems.length > 0 ? (
          clothingItems.map((item) => (
            <ItemCard key={item.id} item={item} onCardClick={onCardClick} />
          ))
        ) : (
          <p>No clothing items found.</p>
        )}
      </ul>
    </section>
  );
}

export default ClothesSection;
