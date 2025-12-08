import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigator.css';
import logo from '../../images/Logo.png';

export default function Navigator() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className={`navigator ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          <img src={logo} alt="GameVerse" className="logo-icon" />
          <span className="logo-text">Code Vibe</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="nav-links desktop-nav">
          <li>
            <Link
              to="/"
              className={isActive('/') ? 'active' : ''}
            >
              HOME
            </Link>
          </li>
          <li>
            <Link
              to="/games"
              className={isActive('/games') ? 'active' : ''}
            >
              GAMES
            </Link>
          </li>
          <li>
            <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>
              CONTACT
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        {/* Mobile Navigation */}
        <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
          <ul className="nav-links mobile-nav-links">
            <li>
              <Link
                to="/"
                className={isActive('/') ? 'active' : ''}
                onClick={closeMobileMenu}
              >
                HOME
              </Link>
            </li>
            <li>
              <Link
                to="/games"
                className={isActive('/games') ? 'active' : ''}
                onClick={closeMobileMenu}
              >
                GAMES
              </Link>
            </li>
            <li>
              <Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={closeMobileMenu}>
                CONTACT
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={closeMobileMenu}></div>
      )}
    </nav>
  );
}
