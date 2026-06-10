import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from './CustomIcons';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }

    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Mock API submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success status after a while
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section">
        <h2 className="section-title">Get in Touch</h2>

        <div className="contact-grid">
          {/* Contact Details Column */}
          <div className="contact-info-column">
            <h3 className="contact-subtitle">Let's build something together</h3>
            <p className="contact-intro-text">
              I am open to internships, freelance projects, and collaborations. Feel free to contact me directly via email, phone, or using the contact form.
            </p>

            <div className="contact-details-list">
              {/* Email Card */}
              <div className="contact-detail-card glass-panel">
                <div className="detail-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div className="detail-content">
                  <h4>Email</h4>
                  <p>kirrshkirrsh185@gmail.com</p>
                  <a href="mailto:kirrshkirrsh185@gmail.com" className="detail-action-link">
                    Send Email
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="contact-detail-card glass-panel">
                <div className="detail-icon-wrapper">
                  <Phone size={20} />
                </div>
                <div className="detail-content">
                  <h4>Phone</h4>
                  <p>0778780167</p>
                  <a href="tel:0778780167" className="detail-action-link">
                    Call Now
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="contact-detail-card glass-panel">
                <div className="detail-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div className="detail-content">
                  <h4>Location</h4>
                  <p>Trincomalee, Sri Lanka</p>
                  <span className="location-badge">Active</span>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="social-links-container">
              <h4 className="social-title">Follow & Connect</h4>
              <div className="social-icons">
                <a
                  href="https://github.com/Kirushajithan2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn glass-panel"
                  title="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn glass-panel"
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-column glass-panel">
            {isSubmitted ? (
              <div className="form-success-container">
                <CheckCircle size={56} className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out, Sriranjan. I will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3 className="form-title">Send a Message</h3>

                {/* Name */}
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="johndoe@example.com"
                  />
                  {errors.email && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* Subject */}
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    placeholder="Internship Inquiry"
                  />
                  {errors.subject && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-input ${errors.message ? 'input-error' : ''}`}
                    placeholder="Hi Sriranjan, I would like to discuss..."
                  ></textarea>
                  {errors.message && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-liquid submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Sending Message...'
                  ) : (
                    <>
                      Send Message <Send size={16} style={{ marginLeft: '8px' }} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
