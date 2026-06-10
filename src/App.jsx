import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import UIUXShowcase from './components/UIUXShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Scroll reveal trigger
  useEffect(() => {
    if (loading) return;

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          } else {
            // Remove to animate again when scrolling back up
            entry.target.classList.remove('active');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className="portfolio-app">
          {/* Animated Background Blobs */}
          <div className="bg-blobs">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>
          </div>

          {/* Sticky Navigation */}
          <Navbar />

          {/* Main Portfolio Sections */}
          <main>
            <div className="reveal-on-scroll">
              <Hero />
            </div>
            
            <div className="reveal-on-scroll">
              <About />
            </div>
            
            <div className="reveal-on-scroll">
              <Education />
            </div>

            <div className="reveal-on-scroll">
              <Certifications />
            </div>

            <div className="reveal-on-scroll">
              <Skills />
            </div>

            <div className="reveal-on-scroll">
              <Services />
            </div>

            <div className="reveal-on-scroll">
              <Projects />
            </div>

            <div className="reveal-on-scroll">
              <UIUXShowcase />
            </div>

            <div className="reveal-on-scroll">
              <Contact />
            </div>
          </main>

          {/* Site Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
