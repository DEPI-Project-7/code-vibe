import React, { useState, useEffect } from 'react';
import './contact.css';
import Navigator from '../Navigator/Navigator';
import Footer from '../Footer/Footer';
import { Mail, Phone, MapPin, MessageCircle, Send, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(''); // 'whatsapp' | 'email' | ''

  useEffect(() => {
    // keep for any future scroll-based interactions
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{11}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) return;

    const message = `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`;
    const whatsappUrl = `https://wa.me/201280635019?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setStatus('whatsapp');
    setTimeout(() => setStatus(''), 3500);
  };

  const handleEmail = () => {
    if (!validateForm()) return;

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(`Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:a7medma7moud75868@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoUrl;
    setStatus('email');
    setTimeout(() => setStatus(''), 3500);
  };

  return (
    <div className="contact-page">
      <div className="bg-gradient"></div>
      <Navigator />

      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <div className="hero-badge">💬 GET IN TOUCH</div>
          <h1 className="contact-title">
            <span className="title-line">LET'S</span>
            <span className="title-main">CONNECT</span>
          </h1>
          <p className="contact-subtitle">
            Have a question or want to work together? We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-grid">
            {/* Contact Info Cards */}
            <div className="contact-info-cards">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Mail className="info-icon" size={24} />
                  <div className="icon-glow"></div>
                </div>
                <h3>Email Us</h3>
                <p>a7medma7moud75868@gmail.com</p>
              </div>

              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Phone className="info-icon" size={24} />
                  <div className="icon-glow"></div>
                </div>
                <h3>Call Us</h3>
                <p>+20 128 063 5019</p>
              </div>

              <div className="info-card">
                <div className="info-icon-wrapper">
                  <MapPin className="info-icon" size={24} />
                  <div className="icon-glow"></div>
                </div>
                <h3>Location</h3>
                <p>El Mansoura, Dakahlia, Egypt</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="form-wrapper">
              <div className="form-header">
                <h2>Send us a Message</h2>
                <p>Fill out the form below and we'll get back to you as soon as possible</p>
              </div>

              <form className="contact-form" onSubmit={(e) => e.preventDefault()} aria-live="polite">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={errors.name ? 'error' : ''}
                    required
                    aria-required="true"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && <span id="error-name" className="error-message">{errors.name}</span>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="01234567890"
                      className={errors.phone ? 'error' : ''}
                      inputMode="numeric"
                      pattern="[0-9\s]+"
                      required
                      aria-required="true"
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                    />
                    {errors.phone && <span id="error-phone" className="error-message">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={errors.email ? 'error' : ''}
                      required
                      aria-required="true"
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                    />
                    {errors.email && <span id="error-email" className="error-message">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className={errors.subject ? 'error' : ''}
                    required
                    aria-required="true"
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                  />
                  {errors.subject && <span id="error-subject" className="error-message">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more..."
                    className={errors.message ? 'error' : ''}
                    required
                    aria-required="true"
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'error-message-field' : undefined}
                  ></textarea>
                  {errors.message && <span id="error-message-field" className="error-message">{errors.message}</span>}
                </div>

                <div className="form-buttons">
                  <button type="button" onClick={handleWhatsApp} className="btn btn-whatsapp">
                    <MessageCircle size={20} />
                    <span>Send via WhatsApp</span>
                    <span className="btn-shine"></span>
                  </button>

                  <button type="button" onClick={handleEmail} className="btn btn-email">
                    <Send size={20} />
                    <span>Send via Email</span>
                    <span className="btn-shine"></span>
                  </button>
                </div>

                {/* status message for UX */}
                {status && (
                  <div className="form-status" role="status" aria-live="polite">
                    {status === 'whatsapp' ? 'Opening WhatsApp...' : 'Opening mail client...'}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>

  );
}