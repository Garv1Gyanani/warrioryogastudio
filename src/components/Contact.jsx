import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    program: 'studio',
    message: '',
  });

  const programLabels = {
    studio: 'Studio Group Classes',
    home: 'At-Home Private Instruction',
    yttc: 'YTTC Certification Course',
    online: 'Online Live Classes',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = formData.message ? `\nMessage: ${formData.message}` : '';
    const text = `Hi, I'd like to inquire about Warrior Yoga Studio.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nProgram: ${programLabels[formData.program]}${msg}\n\nPlease get back to me.`;
    window.open(`https://wa.me/919812731751?text=${encodeURIComponent(text)}`, '_blank');
    setFormData({ name: '', phone: '', program: 'studio', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-info">
          <div className="contact-title">
            <span className="tag-light">Get in Touch</span>
            <h3>Contact Us</h3>
            <p>
              Connect with our team to arrange studio tours, scheduling questions, or
              private training evaluations.
            </p>
          </div>
          <ul className="contact-details-list">
            <li className="detail-item">
              <div className="detail-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <h4>Studio Location</h4>
                <p>Sector 46, Gurugram, Haryana - 122022</p>
              </div>
            </li>
            <li className="detail-item">
              <div className="detail-icon">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div>
                <h4>Phone Inquiries</h4>
                <a href="tel:+919812731751">+91 98127 31751</a>
              </div>
            </li>
            <li className="detail-item">
              <div className="detail-icon">
                <i className="fa-brands fa-instagram"></i>
              </div>
              <div>
                <h4>Social Channel</h4>
                <a
                  href="https://instagram.com/warrioryoga41"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @warrioryoga41 on Instagram
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div className="form-area">
          <h3>Submit an Inquiry</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-input-group">
              <label htmlFor="usrname">Your Name</label>
              <input
                type="text"
                id="usrname"
                placeholder="John Doe"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-input-group">
              <label htmlFor="usrtel">Phone Number</label>
              <input
                type="tel"
                id="usrtel"
                placeholder="+91 XXXXX XXXXX"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="form-input-group full-width">
              <label htmlFor="usrprogram">Select Program</label>
              <select
                id="usrprogram"
                value={formData.program}
                onChange={(e) => setFormData({ ...formData, program: e.target.value })}
              >
                <option value="studio">Studio Group Classes</option>
                <option value="home">At-Home Private Instruction</option>
                <option value="yttc">YTTC Certification Course</option>
                <option value="online">Online Live Classes</option>
              </select>
            </div>
            <div className="form-input-group full-width">
              <label htmlFor="usrmsg">Message (Optional)</label>
              <textarea
                id="usrmsg"
                rows="4"
                placeholder="Mention any health targets or past injury details..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary full-width contact-submit">
              <i className="fa-solid fa-paper-plane"></i>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
