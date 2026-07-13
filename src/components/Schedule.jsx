import { useState } from 'react';
import './Schedule.css';

const morningClasses = [
  {
    time: '04:00 AM - 05:30 AM',
    badge: 'Enrolling',
    title: 'Sunrise Vinyasa Flow',
    desc: 'An early-morning alignment sequence designed to build steady focus and natural physical heat.',
    meta: 'Group Studio Class',
    level: 'All Levels',
  },
  {
    time: '06:00 AM - 07:15 AM',
    badge: 'Few Slots Left',
    title: 'Ashtanga Foundations',
    desc: 'Focuses on precise posture sequences, traditional breath counts, and muscle stability.',
    meta: 'Group Studio Class',
    level: 'Intermediate',
  },
  {
    time: '08:00 AM - 09:30 AM',
    badge: 'Open',
    title: 'Gentle Recovery Flow',
    desc: 'Slow pacing combined with light breathing practices, posture releases, and restorative postures.',
    meta: 'Studio & Virtual',
    level: 'Beginner',
  },
];

const eveningClasses = [
  {
    time: '05:00 PM - 06:15 PM',
    badge: 'Few Slots Left',
    title: 'Power Hatha Vinyasa',
    desc: 'An active, core-focused class designed to build dynamic flexibility and muscle stamina.',
    meta: 'Group Studio Class',
    level: 'Advanced',
  },
  {
    time: '06:30 PM - 07:45 PM',
    badge: 'Enrolling',
    title: 'Yin & Restorative Release',
    desc: 'Deep, long-held passive floor poses that target connective tissues and help quiet the mind.',
    meta: 'Studio & Virtual',
    level: 'All Levels',
  },
  {
    time: '08:00 PM - 09:00 PM',
    badge: 'Open',
    title: 'Pranayama & Nidra',
    desc: 'Deep restorative sleep-state guided meditation and systematic breath-control sequences.',
    meta: 'Virtual Only',
    level: 'All Levels',
  },
];

export default function Schedule({ onBookNow }) {
  const [activeTab, setActiveTab] = useState('morning');
  const classes = activeTab === 'morning' ? morningClasses : eveningClasses;

  return (
    <section id="schedule" className="schedule-section">
      <div className="container">
        <div className="section-header">
          <span className="tag">Weekly Planning</span>
          <h2>Class Timings & Batches</h2>
          <p>Pick a routine that matches your rhythm. We host peaceful early-morning classes and dynamic evening flows.</p>
          <div className="header-line"></div>
        </div>

        <div className="schedule-tabs">
          <button
            className={`tab-btn ${activeTab === 'morning' ? 'active' : ''}`}
            onClick={() => setActiveTab('morning')}
          >
            <i className="fa-solid fa-sun"></i>
            Morning Sessions
          </button>
          <button
            className={`tab-btn ${activeTab === 'evening' ? 'active' : ''}`}
            onClick={() => setActiveTab('evening')}
          >
            <i className="fa-solid fa-moon"></i>
            Evening Sessions
          </button>
        </div>

        <div className="schedule-grid">
          {classes.map((cls, i) => (
            <div className="schedule-card" key={`${activeTab}-${i}`}>
              <div className="schedule-card-top">
                <div className="schedule-time-row">
                  <i className="fa-regular fa-clock"></i>
                  <span className="schedule-time">{cls.time}</span>
                </div>
                <div className="schedule-badge-row">
                  <span className={`schedule-badge ${cls.badge === 'Few Slots Left' ? 'warning' : cls.badge === 'Enrolling' ? 'enrolling' : 'open'}`}>
                    {cls.badge}
                  </span>
                  <span className="schedule-level">{cls.level}</span>
                </div>
                <h4>{cls.title}</h4>
                <p>{cls.desc}</p>
              </div>
              <div className="schedule-card-bottom">
                <span className="schedule-meta">
                  <i className="fa-solid fa-users"></i>
                  {cls.meta}
                </span>
                <button className="schedule-book-btn" onClick={onBookNow}>
                  Book Spot
                  <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
