import './Pricing.css';

const plans = [
  {
    name: 'Single Class',
    subtitle: 'Drop-in session on demand',
    price: '₹700',
    period: 'Per Class',
    features: [
      { text: 'Standard Studio Class', included: true },
      { text: 'Mat & Practice Blocks', included: true },
      { text: 'Shower & Locker Access', included: true },
      { text: 'Structured Study Guides', included: false },
    ],
    popular: false,
    btnText: 'Reserve Pass',
  },
  {
    name: 'Monthly Pass',
    subtitle: 'Full group program access',
    price: '₹5,500',
    period: 'Every Month',
    features: [
      { text: 'Unlimited Studio Group Batches', included: true },
      { text: 'Full Locker Room Access', included: true },
      { text: '1 Free Monthly Guest Pass', included: true },
      { text: 'Weekend Workshops', included: true },
    ],
    popular: true,
    btnText: 'Join Monthly Plan',
  },
  {
    name: 'Certified YTTC',
    subtitle: 'Professional Teacher Certification',
    price: '₹45,000',
    period: 'Full Course',
    features: [
      { text: 'Alliance-Accredited Syllabus', included: true },
      { text: 'Anatomy Training Handouts', included: true },
      { text: 'Post-Graduate Studio Hours', included: true },
      { text: 'Lifetime Practice Network', included: true },
    ],
    popular: false,
    btnText: 'Inquire Course',
  },
];

export default function Pricing({ onBookNow }) {
  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <div className="section-header">
          <span className="tag">Memberships</span>
          <h2>Transparent Packages</h2>
          <p>Select a model matching your wellness targets and personal timetable.</p>
          <div className="header-line"></div>
        </div>
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div className={`pricing-card ${plan.popular ? 'popular' : ''}`} key={i}>
              {plan.popular && (
                <div className="popular-badge">
                  <i className="fa-solid fa-crown"></i>
                  Best Value
                </div>
              )}
              <div className="pricing-card-top">
                <h3>{plan.name}</h3>
                <p className="pricing-subtitle">{plan.subtitle}</p>
                <div className="price-wrap">
                  <span className="price">{plan.price}</span>
                  <span className="period">/ {plan.period}</span>
                </div>
              </div>
              <ul className="pricing-features">
                {plan.features.map((f, j) => (
                  <li key={j} className={!f.included ? 'disabled' : ''}>
                    <i className={`fa-solid ${f.included ? 'fa-circle-check' : 'fa-circle-xmark'}`}></i>
                    {f.text}
                  </li>
                ))}
              </ul>
              <button
                className={`btn ${plan.popular ? 'btn-accent' : 'btn-secondary'} pricing-btn`}
                onClick={onBookNow}
              >
                {plan.btnText}
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
