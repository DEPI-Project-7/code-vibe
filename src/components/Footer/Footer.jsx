import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../../images/Logo.png';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="logo">
              <img src={logo} alt="GameVerse" className="logo-icon" />
              <span className="logo-text">Code Vibe</span>
            </div>
            <p>Your ultimate destination for premium digital games. Discover, download, and play the best games with lightning-fast delivery and top-notch security.</p>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/games">Games</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Categories</h4>
            <ul>
              <li><a href="#action">Action</a></li>
              <li><a href="#rpg">RPG</a></li>
              <li><a href="#racing">Racing</a></li>
              <li><a href="#sports">Sports</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <span>a7medma7moud75868@gmail.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+20 128 063 5019</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>El Mansoura, Egypt</span>
              </div>
            </div>
          </div>

          </div>
        </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; 2025 GameVerse. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#support">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
