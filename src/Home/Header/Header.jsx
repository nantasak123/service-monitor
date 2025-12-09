import HeaderContainer from "./HeaderContainer/HeaderContainer";
import NavBar from "./NavBar.jsx/NavBar";
import "./Header.css"

function Header(){
    return (
        <header>
            <NavBar/>
            <HeaderContainer/>
        </header>
    )
}

export default Header;