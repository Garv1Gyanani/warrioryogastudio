import { useState } from 'react';
import './Syllabus.css';

const weeks = [
  {
    title: 'Week 1: Foundations & Biomechanics',
    content:
      'Learn safe postural foundations, joint mechanics, basic skeletal alignment, and traditional pranayama sequences to establish correct fundamentals.',
    topics: ['Postural Foundations', 'Joint Mechanics', 'Skeletal Alignment', 'Pranayama Basics'],
  },
  {
    title: 'Week 2: Advanced Anatomy & Physiology',
    content:
      'Deep dive into physical musculature, spine structure, muscle activation patterns, and anatomical adjustments to prevent injuries.',
    topics: ['Musculature Deep Dive', 'Spine Structure', 'Muscle Activation', 'Injury Prevention'],
  },
  {
    title: 'Week 3: Philosophy & Meditative Roots',
    content:
      "Study Patanjali's Yoga Sutras, historical lineages, meditative breathing, and cognitive relaxation techniques.",
    topics: ['Yoga Sutras', 'Historical Lineages', 'Meditative Breathing', 'Cognitive Relaxation'],
  },
  {
    title: 'Week 4: Teaching Methodology & Practical Class Design',
    content:
      'Gain active experience in instructional voice training, class adjustments, programming layouts, and studio management fundamentals.',
    topics: ['Voice Training', 'Class Adjustments', 'Programming Layouts', 'Studio Management'],
  },
];

export default function Syllabus() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="syllabus" className="syllabus-section">
      <div className="container">
        <div className="section-header">
          <span className="tag">Curriculum Details</span>
          <h2>YTTC Course Outline</h2>
          <p>Review the structured progression of our certification program for yoga instructors.</p>
          <div className="header-line"></div>
        </div>

        <div className="syllabus-container">
          {weeks.map((week, i) => (
            <div
              className={`syllabus-card ${openIndex === i ? 'open' : ''}`}
              key={i}
            >
              <div
                className="syllabus-header"
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <div className="syllabus-left">
                  <span className="week-num">0{i + 1}</span>
                  <h4>{week.title}</h4>
                </div>
                <div className="syllabus-toggle">
                  <i className={`fa-solid ${openIndex === i ? 'fa-minus' : 'fa-plus'}`}></i>
                </div>
              </div>
              {openIndex === i && (
                <div className="syllabus-body">
                  <p>{week.content}</p>
                  <div className="syllabus-topics">
                    {week.topics.map((topic, j) => (
                      <span className="topic-tag" key={j}>
                        <i className="fa-solid fa-check"></i>
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
