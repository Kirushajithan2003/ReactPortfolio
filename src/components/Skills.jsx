import React, { useState, useEffect, useRef } from 'react';
import { Code, Layout, Server, Database, Cloud, PenTool, Cpu, GitBranch } from 'lucide-react';
import './Skills.css';

export default function Skills() {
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

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code size={20} />,
      skills: [
        { name: 'Java', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'JavaScript', level: 80 },
      ],
    },
    {
      title: 'Frontend',
      icon: <Layout size={20} />,
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Bootstrap', level: 85 },
      ],
    },
    {
      title: 'Backend',
      icon: <Server size={20} />,
      skills: [
        { name: 'Spring Boot', level: 80 },
        { name: 'Node.js', level: 75 },
      ],
    },
    {
      title: 'Database',
      icon: <Database size={20} />,
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 80 },
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: <Cloud size={20} />,
      skills: [
        { name: 'Docker', level: 75 },
        { name: 'Google Cloud Platform (GCP)', level: 70 },
      ],
    },
    {
      title: 'UI/UX',
      icon: <PenTool size={20} />,
      skills: [
        { name: 'Figma', level: 85 },
        { name: 'Wireframing & Prototyping', level: 90 },
      ],
    },
    {
      title: 'Data & AI',
      icon: <Cpu size={20} />,
      skills: [
        { name: 'Machine Learning', level: 70 },
        { name: 'Data Analysis', level: 75 },
      ],
    },
    {
      title: 'Tools',
      icon: <GitBranch size={20} />,
      skills: [
        { name: 'Git', level: 85 },
        { name: 'GitHub', level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section" ref={sectionRef}>
      <div className="section">
        <h2 className="section-title">Technical Expertise</h2>

        <div className="grid-2">
          {skillCategories.map((category, index) => (
            <div key={index} className="skills-category-card glass-panel">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.title}</h3>
              </div>

              <div className="category-body">
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    
                    <div className="skill-bar-container">
                      <div
                        className="skill-bar-progress"
                        style={{
                          width: isIntersecting ? `${skill.level}%` : '0%',
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
