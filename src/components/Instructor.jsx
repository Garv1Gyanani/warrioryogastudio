import './Instructor.css';

export default function Instructor() {
  return (
    <section className="instructor-section">
      <div className="container instructor-grid">
        <div className="instructor-visual">
          <div className="instructor-img-card">
            <div className="img-frame">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600"
                alt="Lead Instructor"
              />
            </div>
            <div className="instructor-card-info">
              <h4>Lead Instructor</h4>
              <span>Founder & Lead Guide</span>
            </div>
          </div>
        </div>
        <div className="instructor-text">
          <span className="tag">Instructors</span>
          <h3>Experienced, <span className="accent-text">Anatomy-Focused</span> Guidance</h3>
          <p>
            At Warrior Yoga, our curriculum and training methodologies are designed directly
            under experienced leadership. With multiple advanced credentials, our instructors
            emphasize precise alignment, mechanical adjustments, and structured breath control.
          </p>
          <p>
            Our teaching approach prioritizes safety and correct positioning, ensuring that
            both beginners and advanced students can deepen their practice without physical strain.
          </p>
          <div className="social-row">
            <a
              href="https://instagram.com/warrioryoga41"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="social-link" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="tel:+919812731751" className="social-link" aria-label="Direct Phone">
              <i className="fa-solid fa-phone"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
