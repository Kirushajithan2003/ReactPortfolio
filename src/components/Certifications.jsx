import React from 'react';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import './Certifications.css';

export default function Certifications() {
  const certifications = [
    {
      title: 'Google Cloud (GCP) MasterClass: GCP Live Projects',
      issuer: 'Udemy',
      badgeColor: 'blue',
      category: 'Cloud Computing',
      link: 'https://www.linkedin.com/in/sriranjan-kirushajithan-943444348/',
    },
    {
      title: 'Python Machine Learning: From Beginner to Pro',
      issuer: 'Udemy',
      badgeColor: 'purple',
      category: 'Data Science & AI',
      link: 'https://www.linkedin.com/in/sriranjan-kirushajithan-943444348/',
    },
    {
      title: 'Java Programming',
      issuer: 'Simplilearn',
      badgeColor: 'red',
      category: 'Programming',
      link: 'https://www.linkedin.com/in/sriranjan-kirushajithan-943444348/',
    },
    {
      title: 'Java Spring Framework',
      issuer: 'Simplilearn',
      badgeColor: 'green',
      category: 'Backend Development',
      link: 'https://www.linkedin.com/in/sriranjan-kirushajithan-943444348/',
    },
    {
      title: 'Python for Beginners',
      issuer: 'University of Moratuwa',
      badgeColor: 'orange',
      category: 'Programming',
      link: 'https://www.linkedin.com/in/sriranjan-kirushajithan-943444348/',
    },
  ];

  return (
    <section id="certifications" className="certifications-section">
      <div className="section">
        <h2 className="section-title">Certifications</h2>

        <div className="grid-3">
          {certifications.map((cert, index) => (
            <div key={index} className="cert-card glass-panel">
              <div className="cert-card-header">
                <div className={`cert-icon-container ${cert.badgeColor}`}>
                  <ShieldCheck size={24} className="cert-icon" />
                </div>
                <span className="cert-issuer">{cert.issuer}</span>
              </div>

              <div className="cert-card-body">
                <h3 className="cert-title">{cert.title}</h3>
                <span className="cert-category-badge">{cert.category}</span>
              </div>

              <div className="cert-card-footer">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-link"
                >
                  Verify Certificate <ExternalLink size={14} style={{ marginLeft: '4px' }} />
                </a>
                <Award size={16} className="cert-decorative-award" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
