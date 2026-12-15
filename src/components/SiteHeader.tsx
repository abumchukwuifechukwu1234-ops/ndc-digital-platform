import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Our Agenda", path: "/agenda" },
  { name: "Leadership", path: "/leadership" },
  { name: "Newsroom", path: "/newsroom" },
  { name: "Opportunities", path: "/opportunities" },
  { name: "Events", path: "/events" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="site-brand" onClick={closeMenu} aria-label="NDC home">
          <img
            className="site-brand-image"
            src={`${import.meta.env.BASE_URL}ndc-logo.jpeg`}
            alt="Nigeria Democratic Congress logo"
            width="52"
            height="64"
          />
          <span className="site-brand-copy">
            <strong>NIGERIA DEMOCRATIC CONGRESS</strong>
            <small>PUBLIC INFORMATION PLATFORM</small>
          </span>
        </Link>

        <button
          className="mobile-menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="site-navigation"
          className={`site-navigation ${menuOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "site-nav-link active" : "site-nav-link"
              }
              onClick={closeMenu}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="site-header-button" onClick={closeMenu}>
          Contact Us <ArrowRight size={15} />
        </Link>
      </div>
    </header>
  );
}
//<img src="/ndc-logo.jpeg" alt="NDC logo" width="52" height="64" />