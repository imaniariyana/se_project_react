import { Link } from "react-router-dom";
import Logo from "../../assets/wtwr.svg";
import Avatar from "../../assets/Avatar.svg";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch.jsx";
import "./Header.css";

function Header({ city, onAddClick }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div className="header__left">
        <Link to="/" className="header__logo-link">
          <img className="header__logo" src={Logo} alt="wtwr" />
        </Link>

        <p className="header__date-and-location">
          {currentDate}
          {city && `, ${city}`}
        </p>
      </div>

      <div className="header__right">
        <ToggleSwitch />

        <button onClick={onAddClick} className="header__button">
          + Add Clothes
        </button>

        <Link to="/profile" className="header__profile-link">
          <p>Terrence Tedegne</p>

          <img className="header__avatar" src={Avatar} alt="Terrence Tedegne" />
        </Link>
      </div>
    </header>
  );
}

export default Header;
