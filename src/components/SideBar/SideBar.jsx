import Avatar from "../../assets/avatar.svg";

function SideBar() {
  return (
    <section className="profile__info">
      <h1 className="profile__name">Terrence Tedegne</h1>

      <img
        className="profile__avatar"
        src={Avatar}
        alt="Terrence Tedegne"
      />
    </section>
  );
}

export default SideBar;
