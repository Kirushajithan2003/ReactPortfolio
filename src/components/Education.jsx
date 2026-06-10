import React from 'react';
import { BookOpen, Calendar, MapPin } from 'lucide-react';
import './Education.css';

export default function Education() {
  const educationData = [
    {
      degree: 'National Diploma in Technology (NDT) in Information Technology',
      institution: 'Institute of Technology, University of Moratuwa',
      period: '2024 – Present',
      location: 'Moratuwa, Sri Lanka',
      description: 'Focusing on core Information Technology fields, including Software Engineering, Database Systems, Web Development, and Computer Networks.',
      current: true,
    },
    {
      degree: 'School Education (Advanced Level & Ordinary Level)',
      institution: "T/Orr's Hill Vivekananda College",
      period: 'Completed Secondary Education',
      location: 'Trincomalee, Sri Lanka',
      description: 'A foundation in mathematics, physics, and science, actively participating in science-focused clubs and technology-related events.',
      current: false,
    },
  ];

  return (
    <section id="education" className="education-section">
      <div className="section">
        <h2 className="section-title">Education & Journey</h2>

        <div className="timeline-container">
          <div className="timeline-track"></div>
          
          {educationData.map((item, index) => (
            <div key={index} className={`timeline-item ${item.current ? 'current' : ''}`}>
              {/* Timeline Marker */}
              <div className="timeline-marker">
                <BookOpen size={16} className="marker-icon" />
              </div>

              {/* Timeline Card */}
              <div className="timeline-card glass-panel">
                <div className="timeline-card-header">
                  <span className="timeline-period">
                    <Calendar size={14} className="card-icon" /> {item.period}
                  </span>
                  {item.current && <span className="status-badge">Present</span>}
                </div>

                <h3 className="timeline-degree">{item.degree}</h3>
                <h4 className="timeline-institution">{item.institution}</h4>
                
                <div className="timeline-meta">
                  <span className="timeline-location">
                    <MapPin size={14} className="card-icon" /> {item.location}
                  </span>
                </div>
                
                <p className="timeline-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
