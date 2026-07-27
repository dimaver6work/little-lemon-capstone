import { Link } from "react-router-dom";
import Logo from "./Logo";

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__brand">
        <Logo />
        <p className="footer__tagline">
          Family owned Mediterranean restaurant, Chicago.
        </p>
      </div>

      <nav className="footer__column" aria-label="Site map">
        <h2 className="footer__heading">Navigation</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/#about">About</Link></li>
          <li><Link to="/#specials">Menu</Link></li>
          <li><Link to="/booking">Reservations</Link></li>
        </ul>
      </nav>

      <div className="footer__column">
        <h2 className="footer__heading">Contact</h2>
        <ul>
          <li>331 E Chicago Ave, Chicago</li>
          <li><a href="tel:+13125550134">+1 312 555 0134</a></li>
          <li><a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a></li>
        </ul>
      </div>

      <div className="footer__column">
        <h2 className="footer__heading">Opening hours</h2>
        <ul>
          <li>Monday to Thursday, 17:00 – 23:00</li>
          <li>Friday and Saturday, 17:00 – 00:00</li>
          <li>Sunday, 17:00 – 22:00</li>
        </ul>
      </div>
    </div>

    <p className="footer__legal">© {new Date().getFullYear()} Little Lemon. Capstone project.</p>
  </footer>
);

export default Footer;
