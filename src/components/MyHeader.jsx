import NavbarHeader from "./navbarHeader";
const MyHeader = () => {
    return (
        <header>
          <div className="container">
            <img className="logo-header" src="./img/dc-logo.png" alt="Logo DC"/>
            <NavbarHeader/>
          </div>
        </header>
    )
}

export default MyHeader