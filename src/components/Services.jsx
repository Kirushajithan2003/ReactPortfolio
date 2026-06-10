import React from 'react';
import { Code2, Palette, Smartphone, CloudUpload, BarChart3 } from 'lucide-react';
import './Services.css';

export default function Services() {
  const services = [
    {
      title: 'Full-Stack Development',
      icon: <Code2 size={24} />,
      desc: 'Developing scalable backend systems with Java Spring Boot/Node.js and intuitive frontends with React.js. Ensuring high performance and clean architectures.',
    },
    {
      title: 'UI/UX Design',
      icon: <Palette size={24} />,
      desc: 'Creating wireframes, user journeys, and prototypes in Figma. Applying human-centric Apple/modern design languages with responsive details.',
    },
    {
      title: 'Mobile App Development',
      icon: <Smartphone size={24} />,
      desc: 'Designing and building cross-platform, responsive interfaces with clean navigation, fluid animations, and solid offline capabilities.',
    },
    {
      title: 'Cloud Deployment',
      icon: <CloudUpload size={24} />,
      desc: 'Configuring Docker containers, managing code pipelines, and deploying web/backend services onto Google Cloud Platform (GCP).',
    },
    {
      title: 'Data Analysis',
      icon: <BarChart3 size={24} />,
      desc: 'Extracting, cleaning, and analyzing data using Python. Applying statistical methods and ML algorithms to generate insights.',
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="section">
        <h2 className="section-title">Services I Offer</h2>

        <div className="services-container">
          {services.map((service, index) => (
            <div key={index} className="service-card glass-panel">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <div className="service-link-accent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
