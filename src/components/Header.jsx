import { useState, useEffect } from 'react';
import './Header.css';

export default function Header({ onBookNow }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <nav className="nav-container">
        <a href="#home" className="logo">
          <div className="logo-icon">
            <i className="fa-solid fa-om"></i>
          </div>
          <span className="logo-text">WARRIOR YOGA</span>
        </a>

        <div
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMenu}>Philosophy</a></li>
          <li><a href="#schedule" onClick={closeMenu}>Schedule</a></li>
          <li><a href="#pricing" onClick={closeMenu}>Pricing</a></li>
          <li><a href="#syllabus" onClick={closeMenu}>YTTC</a></li>
          <li>
            <button
              className="nav-cta"
              onClick={() => { closeMenu(); onBookNow(); }}
            >
              <i className="fa-solid fa-calendar-check"></i>
              Reserve Spot
            </button>
          </li>
        </ul>
      </nav>
      <div className={`nav-backdrop ${menuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
    </header>
  );
}
