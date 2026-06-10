import React, { useState } from 'react';
import { ExternalLink, Filter, Database, Book, ShoppingBag, Film, Bus, Ship } from 'lucide-react';
import { Github } from './CustomIcons';
import './Projects.css';

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const projectsData = [
    {
      title: 'Bus Booking System',
      category: 'Java',
      description: 'A comprehensive ticketing application built using Java and MySQL, allowing users to browse routes, book seats, and manage schedules securely.',
      tech: ['Java', 'MySQL', 'JDBC', 'CSS'],
      github: 'https://github.com/Kirushajithan2003',
      demo: '#',
      icon: <Bus size={40} className="project-svg-icon" />,
    },
    {
      title: 'Netflix UI Frontend Clone',
      category: 'React/JS',
      description: 'A responsive clone of the Netflix streaming dashboard. Features category sliders, search capabilities, and movie detail modular overlay frames.',
      tech: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Vite'],
      github: 'https://github.com/Kirushajithan2003',
      demo: '#',
      icon: <Film size={40} className="project-svg-icon" />,
    },
    {
      title: 'E-Commerce Website',
      category: 'React/JS',
      description: 'A collaborative group project. Includes user accounts, full-featured shopping carts, reviews, order checkout pipelines, and a robust admin inventory panel.',
      tech: ['React.js', 'Node.js', 'MongoDB', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/Kirushajithan2003',
      demo: '#',
      icon: <ShoppingBag size={40} className="project-svg-icon" />,
    },
    {
      title: 'Library Management System',
      category: 'Python',
      description: 'An interactive database utility. Facilitates book tracking, membership logs, checkouts, due-date reminders, and statistical transaction graphs.',
      tech: ['Python', 'MySQL', 'Tkinter', 'Data Analysis'],
      github: 'https://github.com/Kirushajithan2003',
      demo: '#',
      icon: <Book size={40} className="project-svg-icon" />,
    },
    {
      title: 'Logistics and Management System',
      category: 'Java',
      description: 'An enterprise infrastructure project targeting shipment tracking, courier allocation, warehousing optimization, and live dispatch logs.',
      tech: ['Java', 'MySQL', 'Swing', 'Database Design'],
      github: 'https://github.com/Kirushajithan2003',
      demo: '#',
      icon: <Ship size={40} className="project-svg-icon" />,
    },
  ];

  const categories = ['All', 'Java', 'React/JS', 'Python'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="section">
        <h2 className="section-title">Portfolio Projects</h2>

        {/* Filter Controls */}
        <div className="filter-container">
          <div className="filter-badge">
            <Filter size={14} /> <span>Filter:</span>
          </div>
          <div className="filter-buttons">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              {/* Project Card Image/Icon Header */}
              <div className="project-image-placeholder">
                <div className="placeholder-glow"></div>
                <div className="placeholder-content">
                  {project.icon}
                </div>
                <span className="project-category-tag">{project.category}</span>
              </div>

              {/* Project Card Details */}
              <div className="project-details">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tech-badges">
                  {project.tech.map((t, tIndex) => (
                    <span key={tIndex} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>

              {/* Project Card Actions */}
              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-action-btn github-btn"
                >
                  <Github size={16} /> <span>Code</span>
                </a>
                <a
                  href={project.demo}
                  className="project-action-btn demo-btn"
                  onClick={(e) => { if(project.demo === '#') e.preventDefault(); }}
                >
                  <ExternalLink size={16} /> <span>Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
