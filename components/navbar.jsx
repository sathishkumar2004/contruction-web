import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { FaRocket, FaBars, FaTimes, FaArrowRight } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const menuItems = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Services', link: '#services' },
    { name: 'Portfolio', link: '#portfolio' },
    { name: 'Blog', link: '#blog' },
    { name: 'Contact', link: '#contact' }
  ];

  const handleLinkClick = (link) => {
    setActiveLink(link.toLowerCase());
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo">
            <a 
              href="#home" 
              className="logo-text"
              onClick={() => handleLinkClick('home')}
            >
              Design<span>Lab</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <ul className="menu-list">
              {menuItems.map((item, index) => (
                <li key={index} className="menu-item">
                  <a 
                    href={item.link} 
                    className={`menu-link ${activeLink === item.name.toLowerCase() ? 'active' : ''}`}
                    onClick={() => handleLinkClick(item.name)}
                  >
                    <span className="link-text">{item.name}</span>
                    <span className="link-hover"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Button */}
          <div className="navbar-cta">
            <button className="cta-button">
              <span className="cta-text">Get Started</span>
              <FaArrowRight className="cta-icon" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className={`mobile-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <FaTimes className="toggle-icon" />
            ) : (
              <FaBars className="toggle-icon" />
            )}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`}>
          <div className="mobile-menu-content">
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">Menu</span>
              <button 
                className="mobile-menu-close"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <FaTimes />
              </button>
            </div>
            
            <ul className="mobile-menu-list">
              {menuItems.map((item, index) => (
                <li 
                  key={index} 
                  className="mobile-menu-item"
                  style={{ '--delay': `${index * 0.1}s` }}
                >
                  <a 
                    href={item.link} 
                    className={`mobile-menu-link ${activeLink === item.name.toLowerCase() ? 'active' : ''}`}
                    onClick={() => handleLinkClick(item.name)}
                  >
                    <span className="mobile-link-text">{item.name}</span>
                    <div className="mobile-link-indicator">
                      <span className="mobile-link-number">0{index + 1}</span>
                      <FaArrowRight className="mobile-link-arrow" />
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="mobile-menu-footer">
              <div className="mobile-contact-info">
                <h4 className="mobile-contact-title">Let's Connect</h4>
                <p className="mobile-contact-text">
                  Ready to bring your ideas to life? Let's create something amazing together.
                </p>
                <a href="mailto:hello@designlab.com" className="mobile-contact-email">
                  hello@designlab.com
                </a>
              </div>
              
              <div className="mobile-social-links">
                <a href="#" className="social-link">Instagram</a>
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">Dribbble</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Scroll Progress Indicator */}
      <div className="scroll-progress">
        <div className="progress-bar" style={{ width: `${(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100}%` }}></div>
      </div>
    </>
  );
};

export default Navbar;