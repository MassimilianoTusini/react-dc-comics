const NavbarHeader = () => {
  const headerLinks = [
    "CHARACTERS", "COMICS", "MOVIES", "TV", "GAMES",
    "COLLECTIBLES", "VIDEOS", "FANS", "NEWS", "SHOP"
  ];

  return (
    <nav className="header-nav">
      <ul>
        {headerLinks.map((link, index) => (
          <li key={index}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavbarHeader;


