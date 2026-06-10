import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';
import './Footer.css';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleLinkClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo-badge">SK</span>
            <h3>Sriranjan Kirushajithan</h3>
            <p>Aspiring Software Engineer & Data Scientist</p>
          </div>

          <div className="footer-links">
            <button onClick={() => handleLinkClick('home')} className="footer-link">Home</button>
            <button onClick={() => handleLinkClick('about')} className="footer-link">About</button>
            <button onClick={() => handleLinkClick('education')} className="footer-link">Education</button>
            <button onClick={() => handleLinkClick('skills')} className="footer-link">Skills</button>
            <button onClick={() => handleLinkClick('projects')} className="footer-link">Projects</button>
          </div>

          <div className="footer-socials">
            <a href="https://github.com/Kirushajithan2003" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="footer-social-icon" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} Sriranjan Kirushajithan. All rights reserved.
          </p>
          <p className="made-with-text">
            Designed & Built with <Heart size={12} className="heart-icon" /> for Internship Readiness.
          </p>
        </div>

      </div>

      {/* Floating Back to Top Button */}
      <button
        className={`back-to-top-btn ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
