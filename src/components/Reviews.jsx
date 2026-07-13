import { useState } from 'react';
import './Reviews.css';

const reviews = [
  {
    text: 'The early 4:00 AM batch here completely changed my daily routine. I feel focused, grounded, and physically flexible throughout the working day. Patient instructors and a clean space.',
    name: 'Amit Sharma',
    location: 'Gurugram Resident',
    initial: 'A',
  },
  {
    text: 'Their YTTC certification is structured and safety-focused. The alignment guides and anatomical details make it perfect for teachers or advanced students alike.',
    name: 'Priya Patel',
    location: 'Certified YTTC Graduate',
    initial: 'P',
  },
  {
    text: 'I requested private in-home coaching to recover from a chronic shoulder injury. Within two months, I rebuilt my strength with zero pain or structural strain.',
    name: 'Rohit Mehta',
    location: 'Private Home Client',
    initial: 'R',
  },
];

export default function Reviews() {
  const [current, setCurrent] = useState(0);

  const move = (dir) => {
    let next = current + dir;
    if (next >= reviews.length) next = 0;
    if (next < 0) next = reviews.length - 1;
    setCurrent(next);
  };

  return (
    <section id="reviews" className="review-section">
      <div className="container">
        <div className="section-header">
          <span className="tag">Verified Opinions</span>
          <h2>What Our Students Experience</h2>
          <div className="header-line"></div>
        </div>

        <div className="carousel-outer">
          <button className="carousel-nav-btn carousel-nav-prev" onClick={() => move(-1)}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{ transform: `translateX(${-current * 100}%)` }}
            >
              {reviews.map((review, i) => (
                <div className={`carousel-slide ${i === current ? 'active' : ''}`} key={i}>
                  <div className="review-card-premium">
                    <div className="review-quote-icon">
                      <i className="fa-solid fa-quote-left"></i>
                    </div>
                    <div className="review-stars">
                      {[...Array(5)].map((_, j) => (
                        <i className="fa-solid fa-star" key={j}></i>
                      ))}
                    </div>
                    <p className="review-text-large">&ldquo;{review.text}&rdquo;</p>
                    <div className="review-user-row">
                      <div className="review-avatar">{review.initial}</div>
                      <div className="review-info">
                        <h4>{review.name}</h4>
                        <span>{review.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="carousel-nav-btn carousel-nav-next" onClick={() => move(1)}>
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className="carousel-dots">
          {reviews.map((_, i) => (
            <button
              key={i}
              className={`carousel-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
