import React from 'react';
import { SITE_INFO } from '../constants/siteData';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About {SITE_INFO.name}</h1>
        <p className="about-tagline">{SITE_INFO.tagline}</p>
      </div>

      <div className="about-container">
        {/* Overview Section */}
        <section className="about-section">
          <h2>What is JCWF?</h2>
          <p>
            The Jogja Cultural Wellness Festival (JCWF) is a premier event that celebrates 
            the harmonious blend of traditional Javanese culture and modern wellness practices. 
            Held in the heart of Yogyakarta, Indonesia, JCWF brings together practitioners, 
            enthusiasts, and curious minds from around the world.
          </p>
          <p>
            Our festival showcases the rich cultural heritage of Yogyakarta while promoting 
            holistic well-being through various workshops, performances, and interactive sessions.
          </p>
        </section>

        {/* Vision & Mission */}
        <section className="about-section vision-mission">
          <div className="vm-grid">
            <div className="vm-card">
              <h3>Our Vision</h3>
              <p>
                To become a leading cultural wellness festival that bridges traditional wisdom 
                with contemporary wellness practices, fostering global understanding and personal growth.
              </p>
            </div>
            <div className="vm-card">
              <h3>Our Mission</h3>
              <ul>
                <li>Promote cultural preservation and appreciation</li>
                <li>Provide holistic wellness experiences</li>
                <li>Create meaningful connections within the community</li>
                <li>Support local artists and wellness practitioners</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌺</div>
              <h4>Cultural Heritage</h4>
              <p>Honoring and preserving Javanese traditions</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🧘</div>
              <h4>Holistic Wellness</h4>
              <p>Promoting mind, body, and spirit balance</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h4>Community</h4>
              <p>Building connections and shared experiences</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h4>Sustainability</h4>
              <p>Respecting nature and our environment</p>
            </div>
          </div>
        </section>

        {/* Organizing Team (Placeholder) */}
        <section className="about-section">
          <h2>Organizing Team</h2>
          <p className="team-intro">
            JCWF is made possible by a dedicated team of cultural enthusiasts and wellness advocates 
            who are passionate about creating meaningful experiences.
          </p>
          <div className="team-contact">
            <p><strong>For more information, please contact our team:</strong></p>
            <p>Email: info@jcwf.id</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
