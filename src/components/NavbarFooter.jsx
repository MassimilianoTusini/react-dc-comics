const NavbarFooter = () => {
  const footerLinks = [
    {
      title: "DC COMICS",
      links: ["Characters", "Comics", "Movies", "TV", "Games", "Videos", "News"]
    },
    {
      title: "SHOP",
      links: ["Shop DC", "Shop DC Collectibles"]
    },
    {
      title: "DC",
      links: ["Terms Of Use", "Privacy policy", "Ad Choices", "Advertising", "Jobs", "Subscriptions"]
    },
    {
      title: "SITES",
      links: ["DC", "MAD Magazine", "DC Kids", "DC Universe", "DC Power Visa"]
    }
  ];

  return (
    <div>
      {footerLinks.map((footerLink, index) => (
        <div key={index} className="footer-nav">
          <h4>{footerLink.title}</h4>
          <ul>
            {footerLink.links.map((link, j) => (
              <li key={j}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default NavbarFooter;
