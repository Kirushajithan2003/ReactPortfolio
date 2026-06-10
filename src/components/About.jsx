import React, { useState, useEffect, useRef } from 'react';
import { Award, BookOpen, Cpu, Globe } from 'lucide-react';
import './About.css';

// Sub-component for scroll-triggered animated numbers
function AnimatedCounter({ endValue, suffix = '', duration = 1200, triggered }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) {
      setCount(0);
      return;
    }

    let start = 0;
    const target = parseInt(endValue, 10);
    if (isNaN(target)) return;

    const stepTime = Math.max(Math.floor(duration / target), 10);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [triggered, endValue, duration]);

  return (
    <span className="counter-number">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stats = [
    { value: '5', suffix: '+', label: 'Projects Completed' },
    { value: '5', suffix: '', label: 'Udemy & Simplilearn Certifications' },
    { value: '2', suffix: 'nd', label: 'Year IT Undergrad' },
    { value: '20', suffix: '+', label: 'Technical Skills' },
  ];

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="section">
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          {/* Left Bio Card */}
          <div className="about-card-left glass-panel">
            <h3 className="about-subtitle">Sriranjan Kirushajithan</h3>
            <p className="about-text-highlight">
              Information Technology student at the Institute of Technology, University of Moratuwa, Sri Lanka.
            </p>
            <p className="about-bio-text">
              I am driven by a deep interest in Software Engineering, UI/UX Engineering, Data Science, 
              Machine Learning, Cloud Computing, and Full-Stack Development. My primary career objective is to build scalable, 
              efficient backend infrastructures, visually stunning glassmorphic frontend designs, and make data-driven decisions.
            </p>
            <p className="about-bio-text">
              Equipped with knowledge in Java, Python, JavaScript, and cloud architectures, I enjoy finding 
              solutions to complex system challenges.
            </p>

            <div className="about-core-values">
              <div className="value-item">
                <BookOpen className="value-icon" />
                <div>
                  <h4>Continuous Learner</h4>
                  <p>Consistently updating knowledge base with Udemy, Simplilearn, and University certifications.</p>
                </div>
              </div>
              <div className="value-item">
                <Cpu className="value-icon" />
                <div>
                  <h4>Multi-disciplinary Focus</h4>
                  <p>Bridging the gap between software development, data analytics, and user interfaces.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Cards / Stats Area */}
          <div className="about-card-right">
            {/* Quick Cards */}
            <div className="about-cards-subgrid">
              <div className="subcard glass-panel">
                <Globe className="subcard-icon" />
                <h4>Location</h4>
                <p>Trincomalee, Sri Lanka</p>
              </div>
              <div className="subcard glass-panel">
                <Award className="subcard-icon" />
                <h4>Certificates</h4>
                <p>Google Cloud, ML, Java</p>
              </div>
            </div>

            {/* Statistics Counters Panel */}
            <div className="stats-panel glass-panel">
              <h4 className="stats-title">Highlights at a Glance</h4>
              <div className="stats-grid">
                {stats.map((stat, i) => (
                  <div key={i} className="stat-card">
                    <AnimatedCounter
                      endValue={stat.value}
                      suffix={stat.suffix}
                      triggered={isIntersecting}
                    />
                    <p className="stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
