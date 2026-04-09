import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="fade-in">
              Build Your <span className="highlight">Digital Future</span> With Us
            </h1>
            <p className="fade-in">
              Transform your business with cutting-edge web and mobile solutions. 
              We deliver innovative, scalable, and secure applications that drive growth.
            </p>
            <div className="hero-buttons fade-in">
              <Link to="/contact" className="btn btn-primary">
                Get Started →
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                ▶ View Our Work
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Projects Delivered</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Client Satisfaction</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>Team Members</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="gradient-border">
              <div className="gradient-border-content">
                <div style={{ padding: '3rem', textAlign: 'center' }}>
                  <h3 className="gradient-text">Innovation Meets Excellence</h3>
                  <p>Crafting digital experiences that matter</p>
                </div>
              </div>
            </div>
            <div className="floating-card floating-card-1">
              <h4 className="gradient-text">🚀 Fast Delivery</h4>
              <p style={{ margin: 0 }}>Launch in weeks, not months</p>
            </div>
            <div className="floating-card floating-card-2">
              <h4 className="gradient-text">💎 Premium Quality</h4>
              <p style={{ margin: 0 }}>Enterprise-grade solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
