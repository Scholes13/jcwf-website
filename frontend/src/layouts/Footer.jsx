import React from 'react';
import { SITE_INFO, CONTACT_INFO } from '../constants/siteData';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/logo.png" alt={SITE_INFO.shortName} />
              <h3>{SITE_INFO.shortName}</h3>
            </div>
            <p className="footer-tagline">{SITE_INFO.tagline}</p>
            <p className="footer-description">{SITE_INFO.description}</p>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="footer-contact">
              <p className="contact-label">Phone:</p>
              <p>
                <strong>Ann:</strong> +62 89619511169
              </p>
              <p>
                <strong>Jaka:</strong> +62 81548778899
              </p>
              <p className="contact-label">Email:</p>
              <p>
                <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
              </p>
              <p className="contact-label">Instagram:</p>
              <p>
                <a 
                  href={CONTACT_INFO.instagram.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {CONTACT_INFO.instagram.handle}
                </a>
              </p>
            </div>
          </div>

          {/* Event Info */}
          <div className="footer-section">
            <h4>Event Info</h4>
            <div className="footer-event">
              <p><strong>Date:</strong> {SITE_INFO.date}</p>
              <p><strong>Location:</strong> {SITE_INFO.location}</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} {SITE_INFO.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
