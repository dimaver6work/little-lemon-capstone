import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import Logo from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/#about", label: "About" },
  { to: "/#specials", label: "Menu" },
  { to: "/booking", label: "Reservations" },
  { to: "/#specials", label: "Order online" },
  { to: "/booking", label: "Login" },
];

/**
 * Site header. The navigation collapses behind a toggle below 768px; the
 * toggle reports its state through aria-expanded so screen readers announce
 * whether the menu is open.
 */
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="header__inner">
        <Link to="/" className="header__logo" aria-label="Little Lemon, home">
          <Logo />
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="visually-hidden">
            {isOpen ? "Close the menu" : "Open the menu"}
          </span>
          <span className="header__bars" aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`nav ${isOpen ? "nav--open" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="nav__list">
            {links.map(({ to, label }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  className="nav__link"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
