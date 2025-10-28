import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MENU_ITEMS } from '../constants/menuItems';
import { SITE_INFO } from '../constants/siteData';
import { useCarousel } from '../contexts/CarouselContext';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { currentSlide } = useCarousel();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Check if current page is home
  const isHomePage = location.pathname === '/';
  
  // Hide logo on slide 3 (index 2) on home page
  const shouldHideLogo = isHomePage && currentSlide === 2;

  return (
    <header className={`header ${isHomePage ? 'header-transparent' : ''}`}>
      <div className="header-container">
        <div className={`header-logo ${shouldHideLogo ? 'hidden' : ''}`}>
          <Link to="/" onClick={closeMenu}>
            <img src="/logo.png" alt={SITE_INFO.shortName} />
            <span>{SITE_INFO.shortName}</span>
          </Link>
        </div>

        {/* Hamburger Menu */}
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Menu */}
        <nav className={`header-nav ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li>
              <Link
                to="/"
                className={location.pathname === '/' ? 'active' : ''}
                onClick={closeMenu}
              >
                HOME
              </Link>
            </li>
            <li>
              <a
                href="https://jcwf-online.globaltix.com/package/29-nov-2025-30-nov-2025-early-bird-bundling-two-day-pass-287871"
                target="_blank"
                rel="noopener noreferrer"
                className="book-now-btn"
              >
                BOOK NOW
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
