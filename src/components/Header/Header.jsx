import Logo from "../../assets/wtwr.svg";
import Avatar from "../../assets/avatar.svg";
import "./Header.css";

function Header({ city, onAddClick }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });
  return (
    <header className="header">
      <div className="header__left">
        <img className="header__logo" src={Logo} alt="wtwr" />
        <p className="header__date-and-location">
          {currentDate}
          {city && `, ${city}`}
        </p>
      </div>
      <div className="header__right">
        <button onClick={onAddClick} className="header__button">
          + Add Clothes
        </button>
        <p>Terrence Tedegne</p>
        <img className="header__avatar" src={Avatar} alt="Terrence Tedegne" />
      </div>
    </header>
  );
}

export default Header;
