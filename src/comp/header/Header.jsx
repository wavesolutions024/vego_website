import { useState } from "react"
import { IoLogoWhatsapp } from "react-icons/io"
import vegoLogo from "../../assets/vego_logo.png"
import "./Header.scss"

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="header_parent parent">
      <div className="header_cont cont">
        <header className="vego-header">
          <div className="vego-header__inner">
            <a
              aria-label="Vego Holiday and Travel Services home"
              className="vego-header__logo"
              href="#home"
              onClick={closeMenu}
            >
              <img src={vegoLogo} alt="Vego Holiday & Travel Services" />
            </a>
            <nav
              aria-label="Main navigation"
              className={`vego-header__nav${menuOpen ? " is-open" : ""}`}
              id="vego-navigation"
            >
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#destinations" onClick={closeMenu}>Destinations</a>
              <a href="#how-it-works" onClick={closeMenu}>How it works</a>
              <a href="#gallery" onClick={closeMenu}>Gallery</a>
              <a
                className="vego-header__mobile-contact"
                href="https://wa.me/?text=Hi%20Vego%2C%20I%27d%20like%20help%20planning%20a%20trip."
                rel="noreferrer"
                target="_blank"
                onClick={closeMenu}
              >
                <IoLogoWhatsapp aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </nav>
            <div className="vego-header__actions">
              <a
                className="vego-header__whatsapp"
                href="https://wa.me/?text=Hi%20Vego%2C%20I%27d%20like%20help%20planning%20a%20trip."
                rel="noreferrer"
                target="_blank"
              >
                <span aria-hidden="true"><IoLogoWhatsapp /></span>
                <span>WhatsApp</span>
              </a>
              <a className="vego-header__button" href="#booking">
                Plan a trip <span aria-hidden="true">↗</span>
              </a>
            </div>
            <button
              aria-controls="vego-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`vego-header__menu-toggle${menuOpen ? " is-open" : ""}`}
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </header>
      </div>
    </div>
  )
}

export default Header
