import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Send, Terminal } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const titles = ['Software Engineer', 'UI/UX Engineer', 'Data Scientist'];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [typedText, setTypedText] = useState('');

  // Typing effect
  useEffect(() => {
    if (subIndex === titles[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 60 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  useEffect(() => {
    setTypedText(titles[index].substring(0, subIndex));
  }, [subIndex, index]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    // Generate a temporary text file as CV for demonstration
    const cvContent = `CURRICULUM VITAE\n\nName: Sriranjan Kirushajithan\nInstitution: Institute of Technology, University of Moratuwa\nMajor: Information Technology\nSpecializations: Software Engineering, UI/UX Design, Data Science`;
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sriranjan_Kirushajithan_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        
        {/* Text Grid Area */}
        <div className="hero-text-area">
          <div className="hero-badge-container">
            <span className="hero-badge">
              <Terminal size={14} className="badge-icon" /> Ready for Internship
            </span>
          </div>
          
          <h2 className="hero-intro-text">Hello, I'm</h2>
          <h1 className="hero-name">Sriranjan Kirushajithan</h1>
          
          <div className="hero-typing-container">
            <span className="hero-role-label">Aspiring </span>
            <span className="hero-typed-text">{typedText}</span>
            <span className="hero-cursor">|</span>
          </div>

          <p className="hero-description">
            Information Technology student at the Institute of Technology, University of Moratuwa. 
            Passionate about crafting robust systems, designing premium user experiences, 
            and diving deep into data analytics and cloud solutions.
          </p>

          <div className="hero-actions">
            <button className="btn-liquid" onClick={() => handleScrollTo('projects')}>
              View Projects <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </button>
            <button className="btn-liquid-secondary" onClick={() => handleScrollTo('contact')}>
              Contact Me <Send size={18} style={{ marginLeft: '8px' }} />
            </button>
            <button className="cv-download-btn" onClick={handleDownloadCV} title="Download CV">
              <Download size={18} />
              <span>Download CV</span>
            </button>
          </div>
        </div>

        {/* Profile/Illustration Area */}
        <div className="hero-image-area">
          <div className="hero-avatar-wrapper">
            <div className="hero-avatar-glow"></div>
            <img src="https://i.postimg.cc/sfZRsS93/my-new-image(profile).jpg" alt="Profile Photo" className="hero-profile-img" style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover' }} />
            <div className="hero-avatar-card glass-panel">
              {/* Custom High-end SVG Tech Illustration */}
              <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-svg">
                {/* Outer concentric circles */}
                <circle cx="100" cy="100" r="80" stroke="var(--accent-secondary)" strokeWidth="1" strokeDasharray="5 5" opacity="0.3" />
                <circle cx="100" cy="100" r="65" stroke="var(--accent-primary)" strokeWidth="1.5" opacity="0.4" />
                
                {/* Tech node connections */}
                <line x1="100" y1="35" x2="145" y2="70" stroke="var(--accent-primary)" strokeWidth="1.5" opacity="0.6" />
                <line x1="145" y1="70" x2="130" y2="135" stroke="var(--accent-secondary)" strokeWidth="1.5" opacity="0.6" />
                <line x1="130" y1="135" x2="70" y2="135" stroke="var(--accent-primary)" strokeWidth="1.5" opacity="0.6" />
                <line x1="70" y1="135" x2="55" y2="70" stroke="var(--accent-secondary)" strokeWidth="1.5" opacity="0.6" />
                <line x1="55" y1="70" x2="100" y2="35" stroke="var(--accent-primary)" strokeWidth="1.5" opacity="0.6" />
                
                <line x1="100" y1="35" x2="100" y2="100" stroke="var(--accent-secondary)" strokeWidth="1" opacity="0.4" />
                <line x1="145" y1="70" x2="100" y2="100" stroke="var(--accent-primary)" strokeWidth="1" opacity="0.4" />
                <line x1="130" y1="135" x2="100" y2="100" stroke="var(--accent-secondary)" strokeWidth="1" opacity="0.4" />
                <line x1="70" y1="135" x2="100" y2="100" stroke="var(--accent-primary)" strokeWidth="1" opacity="0.4" />
                <line x1="55" y1="70" x2="100" y2="100" stroke="var(--accent-secondary)" strokeWidth="1" opacity="0.4" />
                
                {/* Glowing Nodes */}
                <circle cx="100" cy="35" r="7" fill="var(--accent-primary)" />
                <circle cx="145" cy="70" r="7" fill="var(--accent-secondary)" />
                <circle cx="130" cy="135" r="7" fill="var(--accent-primary)" />
                <circle cx="70" cy="135" r="7" fill="var(--accent-secondary)" />
                <circle cx="55" cy="70" r="7" fill="var(--accent-primary)" />
                <circle cx="100" cy="100" r="12" fill="var(--accent-primary)" />
                
                {/* Core initials */}
                <text x="100" y="105" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="var(--font-heading)">SK</text>
              </svg>
              
              <div className="hero-stats-badge glass-panel">
                <span className="stats-number">IT</span>
                <span className="stats-label">Undergrad</span>
              </div>
              <div className="hero-code-badge glass-panel">
                <span className="code-text">&lt;Code /&gt;</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
