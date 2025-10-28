import React from 'react';
import { CONTACT_INFO, SITE_INFO } from '../constants/siteData';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch with the JCWF team</p>
      </div>

      <div className="contact-container">
        <div className="contact-grid">
          {/* Contact Information */}
          <section className="contact-info-section">
            <h2>Get In Touch</h2>
            <p className="contact-intro">
              Have questions about JCWF 2025? We'd love to hear from you!
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-content">
                  <h3>Phone</h3>
                  {CONTACT_INFO.phones.map((phone, index) => (
                    <p key={index}>
                      <strong>{phone.name}:</strong><br />
                      <a href={`tel:${phone.number}`}>{phone.number}</a>
                    </p>
                  ))}
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div className="contact-content">
                  <h3>Email</h3>
                  <p>
                    <a href={`mailto:${CONTACT_INFO.email}`}>
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📷</div>
                <div className="contact-content">
                  <h3>Instagram</h3>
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

              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-content">
                  <h3>Location</h3>
                  <p>{SITE_INFO.location}</p>
                  <p className="event-date">{SITE_INFO.date}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Form Placeholder */}
          <section className="contact-form-section">
            <h2>Send Us a Message</h2>
            <div className="form-placeholder">
              <div className="form-icon">💬</div>
              <h3>Contact Form Coming Soon</h3>
              <p>
                We're working on an easy-to-use contact form. 
                In the meantime, please reach out to us via phone, email, or Instagram!
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Contact;
