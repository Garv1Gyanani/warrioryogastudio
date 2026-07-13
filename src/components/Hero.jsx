import './Hero.css';

export default function Hero({ onBookNow }) {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-pattern"></div>
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fa-solid fa-award"></i>
            <span>Registered YTTC School</span>
          </div>
          <h1>
            Find Your <span className="hero-accent">Inner Balance</span>
          </h1>
          <p className="hero-desc">
            Located in Sector 46, Gurugram, we offer classical alignment group practices,
            dedicated in-home tutoring, and accredited master teacher certification modules.
          </p>
          <div className="hero-stats-row">
            <div className="hero-stat">
              <span className="hero-stat-num">4.9</span>
              <span className="hero-stat-label">Google Rating</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-num">500+</span>
              <span className="hero-stat-label">Students Trained</span>
            </div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat">
              <span className="hero-stat-num">8+</span>
              <span className="hero-stat-label">Years Experience</span>
            </div>
          </div>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onBookNow}>
              <i className="fa-solid fa-calendar-check"></i>
              Inquire Guest Pass
            </button>
            <a href="#schedule" className="btn btn-secondary">
              <i className="fa-regular fa-clock"></i>
              Weekly Schedule
            </a>
          </div>
        </div>
        <div className="hero-image-area">
          <div className="hero-image-wrapper">
            <div className="hero-circle-backdrop"></div>
            <div className="hero-circle-accent"></div>
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800"
              alt="Meditation Class"
              className="hero-main-img"
            />
            <div className="hero-floating-card">
              <i className="fa-solid fa-spa"></i>
              <div>
                <span className="fc-title">Next Session</span>
                <span className="fc-time">Tomorrow, 4:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
