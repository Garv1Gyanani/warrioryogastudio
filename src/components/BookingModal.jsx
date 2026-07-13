import { useState } from 'react';
import './BookingModal.css';

export default function BookingModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    batch: 'early',
  });

  const batchLabels = {
    early: 'Sunrise Flow (4:00 AM)',
    ashtanga: 'Ashtanga (6:00 AM)',
    power: 'Power Vinyasa (5:00 PM)',
    home: 'At-Home Session Request',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Hi, I'd like to book a free pass at Warrior Yoga Studio.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nPreferred Batch: ${batchLabels[formData.batch]}\n\nPlease get back to me to confirm.`;
    const whatsappUrl = `https://wa.me/919812731751?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setFormData({ name: '', phone: '', batch: 'early' });
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="modal-header">
          <div className="modal-icon">
            <i className="fa-solid fa-spa"></i>
          </div>
          <h3>Book Your Free Pass</h3>
          <p>Connect with a trainer to organize your studio trial class.</p>
        </div>
        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="modalName">Full Name</label>
            <input
              type="text"
              id="modalName"
              placeholder="E.g., Priya Patel"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="modal-field">
            <label htmlFor="modalPhone">Phone Number</label>
            <input
              type="tel"
              id="modalPhone"
              placeholder="+91 XXXXX XXXXX"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
          <div className="modal-field">
            <label htmlFor="modalPref">Preferred Batch</label>
            <select
              id="modalPref"
              value={formData.batch}
              onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
            >
              <option value="early">Sunrise Flow (4:00 AM)</option>
              <option value="ashtanga">Ashtanga (6:00 AM)</option>
              <option value="power">Power Vinyasa (5:00 PM)</option>
              <option value="home">At-Home Session Request</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary modal-submit">
            <i className="fa-solid fa-calendar-check"></i>
            Confirm Placement
          </button>
        </form>
      </div>
    </div>
  );
}
