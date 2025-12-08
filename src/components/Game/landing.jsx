import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './landing.css';
import image from "../../images/spase.jpg";
import car from "../../images/bb.jpg";
import zz from "../../images/zz.jpg";
import Navigator from '../Navigator/Navigator';
import Footer from '../Footer/Footer';
import trailer from "../../images/trril.mp4";

export default function GameStoreLanding() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="bg-gradient" style={{
        transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
      }}></div>

      {/* Navigator */}
      <Navigator />

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">UNLEASH THE</span>
            <span className="title-main">GAMER</span>
            <span className="title-sub">IN YOU</span>
          </h1>
          <p className="hero-subtitle">
            Experience the most epic gaming collection with stunning graphics,
            <br />immersive gameplay, and endless adventures
          </p>
            <div className="hero-buttons">
              <Link to="/games" className="btn btn-primary">
                <span>EXPLORE GAMES</span>
                <span className="btn-shine"></span>
              </Link>
              <button className="btn btn-secondary">
                <a href={trailer}>Watch Trailer</a>
              </button>
            </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Games</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Players</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">4.9★</div>
              <div className="stat-label">Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games Preview */}
      <section className="featured-preview" id="games">
        <div className="game-card" style={{animationDelay: '0s'}}>
          <img src={zz} alt="Action Game" className="card-image" />
          <div className="card-glow"></div>
          <div className="card-content">
            <span className="card-tag">ACTION</span>
            <h3>Cyber Warrior</h3>
          </div>
        </div>
        <div className="game-card" style={{animationDelay: '0.1s'}}>
          <img src={image} alt="RPG Game" className="card-image" />
          <div className="card-glow"></div>
          <div className="card-content">
            <span className="card-tag">RPG</span>
            <h3>Dark Galaxy</h3>
          </div>
        </div>
        <div className="game-card" style={{animationDelay: '0.2s'}}>
          <img src={car} alt="Racing Game" className="card-image" />
          <div className="card-glow"></div>
          <div className="card-content">
            <span className="card-tag">RACING</span>
            <h3>Racing X</h3>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">WHY CHOOSE US</span>
            <h2 className="section-title">PREMIUM GAMING EXPERIENCE</h2>
            <p className="section-desc">Everything you need for the ultimate gaming journey</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">⚡</div>
                <div className="icon-glow"></div>
              </div>
              <h3>Lightning Fast</h3>
              <p>Instant downloads with no wait time. Start playing in seconds with our optimized servers</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🎬</div>
                <div className="icon-glow"></div>
              </div>
              <h3>4K Trailers</h3>
              <p>Watch stunning gameplay videos in crystal clear quality before you download</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🔒</div>
                <div className="icon-glow"></div>
              </div>
              <h3>100% Secure</h3>
              <p>All games verified and scanned. Your safety is our top priority</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">🆕</div>
                <div className="icon-glow"></div>
              </div>
              <h3>Daily Updates</h3>
              <p>New releases added every day. Never miss out on the hottest games</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-bg"></div>
        <div className="cta-content">
          <h2 className="cta-title">READY TO START YOUR ADVENTURE?</h2>
          <p className="cta-text">Join thousands of gamers and discover your next favorite game</p>
          <Link to="/games" className="btn btn-cta">
            <button className="btn btn-cta">
              <span>GET STARTED NOW</span>
              <span className="btn-shine"></span>
            </button>
          </Link>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">GET IN TOUCH</span>
            <h2 className="section-title">CONTACT US</h2>
            <p className="section-desc">Have questions? We'd love to hear from you</p>
          </div>
          
          <div className="contact-cards">
            <a href="mailto:a7medma7moud75868@gmail.com" className="contact-card">
              <div className="contact-icon-wrapper">
                <div className="contact-icon">📧</div>
                <div className="icon-glow"></div>
              </div>
              <h3>Email Us</h3>
              <p>a7medma7moud75868@gmail.com</p>
              <span className="contact-arrow">→</span>
            </a>
            
            <a href="https://wa.me/201280635019" target="_blank" rel="noopener noreferrer" className="contact-card">
              <div className="contact-icon-wrapper">
                <div className="contact-icon">📱</div>
                <div className="icon-glow"></div>
              </div>
              <h3>WhatsApp</h3>
              <p>01280635019</p>
              <span className="contact-arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}