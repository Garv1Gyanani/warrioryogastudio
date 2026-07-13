import './Gallery.css';

const galleryItems = [
  {
    img: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=800',
    alt: 'Studio Room',
    title: 'Main Practice Room',
    subtitle: 'Quiet, light-filled surroundings',
    wide: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=500',
    alt: 'Meditation items',
    title: 'Props & Support',
    subtitle: 'Traditional blocks & cushions',
  },
  {
    img: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?q=80&w=500',
    alt: 'Dynamic Stretch',
    title: 'Vinyasa Class',
    subtitle: 'Daily alignment & postures',
  },
  {
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=500',
    alt: 'Trainer support',
    title: 'Adjustments',
    subtitle: 'Safety-oriented posture guides',
  },
  {
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800',
    alt: 'At home class',
    title: 'At-Home Practice',
    subtitle: 'One-on-one guidance in Gurugram',
    wide: true,
  },
];

export default function Gallery() {
  return (
    <section className="gallery-section">
      <div className="container">
        <div className="section-header">
          <span className="tag">Studio Sanctuary</span>
          <h2>Active Studio Spaces</h2>
          <p>
            Follow our journey on{' '}
            <a
              href="https://instagram.com/warrioryoga41"
              target="_blank"
              rel="noopener noreferrer"
              className="ig-link"
            >
              Instagram
            </a>{' '}
            to see our active community.
          </p>
          <div className="header-line"></div>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <div className={`gallery-item ${item.wide ? 'wide' : ''}`} key={i}>
              <img src={item.img} alt={item.alt} loading="lazy" />
              <div className="gallery-overlay">
                <div className="gallery-overlay-content">
                  <h4>{item.title}</h4>
                  <span>{item.subtitle}</span>
                  <a
                    href="https://instagram.com/warrioryoga41"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gallery-view-btn"
                  >
                    <i className="fa-brands fa-instagram"></i>
                    View on Instagram
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
