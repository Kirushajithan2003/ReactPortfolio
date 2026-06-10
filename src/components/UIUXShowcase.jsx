import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, ArrowRightLeft, Eye } from 'lucide-react';
import { Figma } from './CustomIcons';
import './UIUXShowcase.css';

export default function UIUXShowcase() {
  const [activeSlide, setActiveSlide] = useState(0);

  const showcaseSlides = [
    {
      title: 'Wireframes & Information Architecture',
      icon: <Layers size={22} />,
      description: 'Creating lo-fi structures to optimize content flow and verify usability assumptions prior to high-fidelity detailing. Prioritizing reading hierarchy and user friction reduction.',
      figmaFeatures: ['Layout Grids', 'Components', 'Auto Layout', 'Content Mapping'],
      svgContent: (
        <svg viewBox="0 0 240 160" fill="none" className="showcase-svg">
          {/* Mock Browser/Frame */}
          <rect x="10" y="10" width="220" height="140" rx="6" stroke="var(--text-tertiary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="20" cy="20" r="3" fill="var(--text-tertiary)" />
          <circle cx="30" cy="20" r="3" fill="var(--text-tertiary)" />
          {/* Wireframe Blocks */}
          <rect x="25" y="38" width="50" height="15" rx="3" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5" />
          <rect x="25" y="60" width="105" height="40" rx="3" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5" />
          {/* Wireframe Placeholder Image (X box) */}
          <rect x="140" y="38" width="75" height="62" rx="3" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5" />
          <line x1="140" y1="38" x2="215" y2="100" stroke="var(--text-tertiary)" strokeWidth="1" />
          <line x1="140" y1="100" x2="215" y2="38" stroke="var(--text-tertiary)" strokeWidth="1" />
          {/* Lower layout lines */}
          <line x1="25" y1="115" x2="215" y2="115" stroke="var(--text-tertiary)" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="25" y="125" width="40" height="12" rx="6" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: 'Interactive Prototypes',
      icon: <Eye size={22} />,
      description: 'Developing high-fidelity clickable mockups featuring smart animations, overlay triggers, and interactive variables to replicate precise production-ready behaviors.',
      figmaFeatures: ['Smart Animate', 'Component States', 'Overlay Transitions', 'User Testing'],
      svgContent: (
        <svg viewBox="0 0 240 160" fill="none" className="showcase-svg">
          {/* Phone Frame */}
          <rect x="80" y="10" width="80" height="140" rx="10" stroke="var(--accent-primary)" strokeWidth="2" />
          <rect x="110" y="14" width="20" height="4" rx="2" fill="var(--accent-primary)" />
          {/* Prototype details */}
          <rect x="90" y="30" width="60" height="25" rx="4" fill="var(--accent-glow)" stroke="var(--accent-primary)" strokeWidth="1.5" />
          <circle cx="105" cy="42" r="5" fill="var(--accent-primary)" />
          <line x1="116" y1="39" x2="140" y2="39" stroke="var(--accent-primary)" strokeWidth="1.5" />
          <line x1="116" y1="45" x2="132" y2="45" stroke="var(--accent-primary)" strokeWidth="1" />
          {/* Tap gesture dot */}
          <circle cx="120" cy="85" r="8" fill="rgba(37, 99, 235, 0.4)" stroke="var(--accent-primary)" strokeWidth="1.5" className="pulse-dot" />
          <line x1="120" y1="85" x2="135" y2="110" stroke="var(--accent-primary)" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Target Frame */}
          <rect x="90" y="105" width="60" height="30" rx="4" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      title: 'User Flow Designs',
      icon: <ArrowRightLeft size={22} />,
      description: 'Mapping comprehensive customer pathways to optimize navigation models, handle system edge cases, and align software logic to human interaction models.',
      figmaFeatures: ['Journey Mapping', 'Figma Jam', 'Branching Logic', 'UX Maps'],
      svgContent: (
        <svg viewBox="0 0 240 160" fill="none" className="showcase-svg">
          {/* Flow Node 1 */}
          <rect x="15" y="65" width="50" height="30" rx="4" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
          <text x="40" y="83" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontWeight="bold">Start</text>
          {/* Arrow */}
          <path d="M 65 80 L 95 80" stroke="var(--accent-primary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
          {/* Decision Node */}
          <path d="M 115 55 L 135 80 L 115 105 L 95 80 Z" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" />
          {/* Decision text */}
          <text x="115" y="83" textAnchor="middle" fill="var(--accent-primary)" fontSize="7" fontWeight="bold">Auth?</text>
          {/* Arrow Up */}
          <path d="M 115 55 L 115 35 L 155 35" stroke="var(--accent-primary)" strokeWidth="1.5" />
          <rect x="155" y="20" width="60" height="30" rx="4" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
          <text x="185" y="38" textAnchor="middle" fill="var(--text-secondary)" fontSize="7">Dashboard</text>
          {/* Arrow Down */}
          <path d="M 115 105 L 115 125 L 155 125" stroke="var(--text-tertiary)" strokeWidth="1.5" />
          <rect x="155" y="110" width="60" height="30" rx="4" fill="none" stroke="var(--text-tertiary)" strokeWidth="1.5" />
          <text x="185" y="128" textAnchor="middle" fill="var(--text-tertiary)" fontSize="7">Login Page</text>

          {/* SVG Arrow Marker definition */}
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-primary)" />
            </marker>
          </defs>
        </svg>
      ),
    },
    {
      title: 'High-Fidelity UI Mockups',
      icon: <Figma size={22} />,
      description: 'Crafting visually stunning screen designs focusing on exact grids, color harmonious templates, typography hierarchy, and glassmorphic micro-layouts.',
      figmaFeatures: ['Typography Rules', 'Color Variables', 'Design Systems', 'Export Assets'],
      svgContent: (
        <svg viewBox="0 0 240 160" fill="none" className="showcase-svg">
          {/* Frame card */}
          <rect x="20" y="20" width="200" height="120" rx="12" fill="var(--glass-bg)" stroke="var(--accent-secondary)" strokeWidth="1.5" style={{ backdropFilter: 'blur(5px)' }} />
          <circle cx="45" cy="45" r="12" fill="var(--accent-gradient)" />
          <rect x="65" y="38" width="80" height="8" rx="4" fill="var(--text-primary)" />
          <rect x="65" y="50" width="45" height="5" rx="2.5" fill="var(--text-secondary)" />
          
          <rect x="35" y="75" width="170" height="50" rx="8" fill="var(--glass-border)" />
          <line x1="45" y1="90" x2="195" y2="90" stroke="var(--text-secondary)" strokeWidth="1.5" />
          <line x1="45" y1="100" x2="165" y2="100" stroke="var(--text-tertiary)" strokeWidth="1" />
          <line x1="45" y1="110" x2="115" y2="110" stroke="var(--text-tertiary)" strokeWidth="1" />
        </svg>
      ),
    },
  ];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? showcaseSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === showcaseSlides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="uiux-showcase" className="uiux-section">
      <div className="section">
        <h2 className="section-title">UI/UX Showcase</h2>
        <p className="uiux-section-intro">
          Leveraging Figma as a primary layout tool to architect human-centered interfaces, 
          wireframe logic structures, and detail responsive digital systems.
        </p>

        <div className="showcase-container glass-panel">
          {/* Left illustration grid */}
          <div className="showcase-visual-side">
            <div className="figma-branding-badge">
              <Figma size={16} /> <span>Figma Design</span>
            </div>
            <div className="svg-frame-wrapper">
              {showcaseSlides[activeSlide].svgContent}
            </div>
          </div>

          {/* Right text detailing */}
          <div className="showcase-content-side">
            <div className="showcase-slide-header">
              <div className="slide-icon-box">
                {showcaseSlides[activeSlide].icon}
              </div>
              <h3 className="slide-title">{showcaseSlides[activeSlide].title}</h3>
            </div>

            <p className="slide-desc">{showcaseSlides[activeSlide].description}</p>

            <div className="slide-features">
              <h4 className="features-label">Core Processes:</h4>
              <div className="features-badge-list">
                {showcaseSlides[activeSlide].figmaFeatures.map((feat, fIndex) => (
                  <span key={fIndex} className="feat-badge">{feat}</span>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="slide-controls">
              <div className="slide-indicators">
                {showcaseSlides.map((_, i) => (
                  <button
                    key={i}
                    className={`indicator-dot ${activeSlide === i ? 'active' : ''}`}
                    onClick={() => setActiveSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                  ></button>
                ))}
              </div>
              
              <div className="control-buttons">
                <button className="slider-nav-btn" onClick={handlePrev} aria-label="Previous Slide">
                  <ChevronLeft size={20} />
                </button>
                <button className="slider-nav-btn" onClick={handleNext} aria-label="Next Slide">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
