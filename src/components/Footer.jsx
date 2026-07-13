import './Footer.css';

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-intro">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <i className="fa-solid fa-om"></i>
            </div>
            <span>WARRIOR YOGA</span>
          </div>
          <p>
            Nurturing physical biomechanics, progressive strength, and mindful presence in
            Sector 46, Gurugram.
          </p>
          <div className="footer-socials">
            <a
              href="https://instagram.com/warrioryoga41"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a
              href="https://maps.google.com/?q=Warrior+Yoga+studio+Sector+46+Gurugram"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
            >
              <i className="fa-solid fa-location-dot"></i>
            </a>
            <a href="tel:+919812731751" aria-label="Phone">
              <i className="fa-solid fa-phone"></i>
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h4>Yoga Programs</h4>
          <ul>
            <li><a href="#schedule">Studio Group Practice</a></li>
            <li><a href="#pricing">Accredited YTTC</a></li>
            <li><a href="#about">Private Home Care</a></li>
            <li><a href="#schedule">Virtual Live Batches</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Philosophy</a></li>
            <li><a href="#schedule">Class Timings</a></li>
            <li><a href="#pricing">Membership Plans</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; 2025 Warrior Yoga Studio. All rights reserved.</p>
        <p>Sector 46, Gurugram, India</p>
      </div>
    </footer>
  );
}
