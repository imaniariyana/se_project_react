import Logo from "../assets/wtwr.svg";

function Header({ city }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });
  return (
    <header>
      <img src={Logo} alt="wtwr" />
      <p>{currentDate}</p> <p>{city}</p>
      <button>+ Add Clothes</button>
    </header>
  );
}

export default Header;
