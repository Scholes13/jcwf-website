import React from 'react';
import './Program.css';

const Program = () => {
  return (
    <div className="program-page">
      <div className="program-hero">
        <h1>Festival Program</h1>
        <p>Discover our exciting lineup of events and activities</p>
      </div>

      <div className="program-container">
        <section className="coming-soon-section">
          <div className="coming-soon-icon">📅</div>
          <h2>Program Schedule Coming Soon</h2>
          <p>
            We're currently curating an amazing lineup of cultural performances, wellness workshops, 
            and interactive sessions for JCWF 2025.
          </p>
          <p>
            Stay tuned for updates on our exciting program featuring traditional Javanese arts, 
            modern wellness practices, workshops, and much more!
          </p>
        </section>
      </div>
    </div>
  );
};

export default Program;
