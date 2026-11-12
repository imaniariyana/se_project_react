function ItemCard({ item }) {
  return (
    <li>
      {item.name}
      <img src={item.link} alt={item.name} />
    </li>
  );
}

export default ItemCard;
