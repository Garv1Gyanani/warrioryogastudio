import './Stats.css';

const stats = [
  { icon: 'fa-solid fa-star', value: '4.9', label: 'Verified Google Rating', suffix: '★' },
  { icon: 'fa-solid fa-sun', value: '04:00 AM', label: 'Morning Batch Starts', suffix: '' },
  { icon: 'fa-solid fa-gem', value: 'Premium', label: 'Wall Rope Yoga Props', suffix: '' },
  { icon: 'fa-solid fa-certificate', value: 'Accredited', label: 'YTTC Course Tiers', suffix: '' },
];

export default function Stats() {
  return (
    <div className="stats-section">
      <div className="container stats-grid">
        {stats.map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">
              <i className={stat.icon}></i>
            </div>
            <div className="stat-content">
              <h3>
                {stat.value}
                {stat.suffix && <span className="stat-suffix">{stat.suffix}</span>}
              </h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
