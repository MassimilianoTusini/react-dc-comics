const NavbarMain = () => {
  const mainLinks = [
    { img: "/img/buy-comics-digital-comics.png", text: "DIGITAL COMICS" },
    { img: "/img/buy-comics-merchandise.png", text: "DC MERCHANDISE" },
    { img: "/img/buy-comics-subscriptions.png", text: "SUBSCRIPTION" },
    { img: "/img/buy-comics-shop-locator.png", text: "COMIC SHOP LOCATOR" },
    { img: "/img/buy-dc-power-visa.svg", text: "DC POWER VISA" }
  ];

  return (
    <div className="main-nav">
        {mainLinks.map((mainLink, index) => (
          <div className="feature" key={index}>
            <img src={mainLink.img} alt={mainLink.text} className="navbar-icons" />
            <p>{mainLink.text}</p>
          </div>
        ))}
    </div>
  );
};

export default NavbarMain;
