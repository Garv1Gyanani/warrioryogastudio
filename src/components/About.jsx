import './About.css';

const checklist = [
  'Traditional Hatha & Vinyasa',
  'Certified Instructor Training',
  'Specialized Wall Rope Yoga',
  'At-Home Private Lessons',
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-visuals">
          <div className="about-img-wrapper about-img-main-wrapper">
            <img
              src="https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=800"
              alt="Mindful Breathing"
              className="about-img-main"
            />
          </div>
          <div className="about-img-wrapper about-img-secondary-wrapper">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800"
              alt="Hatha Stretching"
              className="about-img-secondary"
            />
          </div>
          <div className="about-exp-badge">
            <span className="exp-num">8+</span>
            <span className="exp-label">Years of<br/>Experience</span>
          </div>
        </div>
        <div className="about-text">
          <span className="tag">About Us</span>
          <h3>Deepening Alignment, <span className="accent-text">Presence & Power</span></h3>
          <p>
            Our serene sanctuary in Sector 46, Gurugram, serves as a peaceful retreat from
            daily life. Rooted strictly in anatomical alignment, breath control, and classical
            sequences, our classes support long-term physical health and safe progression.
          </p>
          <p>
            Whether you practice in our group studio, arrange custom one-on-one sessions at
            your home, or study in our comprehensive instructor course (YTTC), we focus on
            helping you build clean mechanics, stability, and peaceful clarity.
          </p>
          <ul className="checklist">
            {checklist.map((item, i) => (
              <li key={i}>
                <div className="check-icon">
                  <i className="fa-solid fa-check"></i>
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
