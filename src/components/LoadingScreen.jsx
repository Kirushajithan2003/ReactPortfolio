import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      const doneTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 600);
      return () => clearTimeout(doneTimer);
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className={`loading-screen ${fade ? 'fade-out' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo">
          <span className="logo-text">SK</span>
          <div className="logo-ring"></div>
        </div>
        <h1 className="loading-title">Sriranjan Kirushajithan</h1>
        <p className="loading-subtitle">Portfolio</p>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      </div>
    </div>
  );
}
