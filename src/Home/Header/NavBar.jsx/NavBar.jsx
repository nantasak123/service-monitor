import logo from "../../../assets/Home/Header/NavBar/logo.svg";
import category from "../../../assets/Home/Header/NavBar/category.svg";
import "./NavBar.css"

function NavBar() {
  return (
    <nav>
      <img src={logo} alt="" />
      <button className="nav-button">
        <img src={category} alt="" />
      </button>
    </nav>
  );
}

export default NavBar;
