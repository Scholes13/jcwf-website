import React from 'react';
import './Gallery.css';

const Gallery = () => {
  return (
    <div className="gallery-page">
      <div className="gallery-hero">
        <h1>Gallery</h1>
        <p>Moments from our cultural wellness journey</p>
      </div>

      <div className="gallery-container">
        <section className="coming-soon-section">
          <div className="coming-soon-icon">📸</div>
          <h2>Gallery Coming Soon</h2>
          <p>
            We're preparing an inspiring collection of photos and videos from past events 
            and behind-the-scenes moments of JCWF 2025 preparation.
          </p>
          <p>
            Check back soon to explore the vibrant energy and beautiful moments 
            captured at our festival!
          </p>
        </section>
      </div>
    </div>
  );
};

export default Gallery;
