import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import SEO from '../../components/SEO/SEO';
import { blogService, projectService } from '../../services/api';
import './Home.css';

const Home: React.FC = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const projectsRes = await projectService.getAll();
      setProjects(projectsRes.data.slice(0, 3));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Custom web applications built with modern frameworks and best practices.'
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps for iOS and Android.'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure on AWS, Azure, and Google Cloud.'
    },
    {
      icon: '⚙️',
      title: 'DevOps & CI/CD',
      description: 'Automated deployment pipelines and infrastructure as code.'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Inc',
      content: 'Devlance transformed our digital presence. Their team delivered beyond expectations.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      company: 'InnovateCo',
      content: 'Professional, efficient, and innovative. Best development partner we\'ve worked with.',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager',
      company: 'GrowthLabs',
      content: 'Outstanding quality and support. They truly understand modern software development.',
      rating: 5
    }
  ];

  const techStack = [
    { name: 'React', icon: '⚛️' },
    { name: 'TypeScript', icon: '📘' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Python', icon: '🐍' },
    { name: 'AWS', icon: '☁️' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Kubernetes', icon: '☸️' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Redis', icon: '🔴' },
    { name: 'GraphQL', icon: '◈' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'Git & GitHub', icon: '🔧' },
    { name: 'CI/CD', icon: '🚀' }
  ];

  return (
    <div className="home">
      <SEO 
        title="Devlance - Premium Web Development & Digital Solutions"
        description="Transform your business with cutting-edge web development, mobile apps, and digital solutions. Expert team delivering scalable, secure, and innovative software."
        keywords="web development, mobile apps, software development, digital solutions, custom software, SaaS, API development"
      />
      <Hero />

      <section className="section services-preview">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Comprehensive digital solutions tailored to your business needs</p>
          </div>
          <div className="grid grid-4">
            {services.map((service, index) => (
              <div key={index} className="card service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link to="/services" className="service-link">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section portfolio-preview">
        <div className="container">
          <div className="section-title">
            <h2>Featured Projects</h2>
            <p>Showcasing our latest work and success stories</p>
          </div>
          <div className="grid grid-3">
            {projects.length > 0 ? (
              projects.map((project: any) => (
                <div key={project.id} className="card project-card">
                  {project.imageUrl && (
                    <img src={project.imageUrl} alt={project.title} className="project-image" />
                  )}
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.technologies && (
                    <div className="tech-tags">
                      {project.technologies.split(',').map((tech: string, i: number) => (
                        <span key={i} className="tech-tag">{tech.trim()}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p>No projects available</p>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/portfolio" className="btn btn-primary">
              View All Projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="section tech-stack">
        <div className="container">
          <div className="section-title">
            <h2>Technologies We Use</h2>
            <p>Building with the latest and most reliable technologies</p>
          </div>
          <div className="tech-grid">
            {techStack.map((tech, index) => (
              <div key={index} className="tech-item">
                <span className="tech-icon">{tech.icon}</span>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-title">
            <h2>What Our Clients Say</h2>
            <p>Trusted by businesses worldwide</p>
          </div>
          <div className="grid grid-3">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card testimonial-card">
                <div className="rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i}>⭐</span>
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role} at {testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's build something amazing together</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Get Started →
              </Link>
              <Link to="/pricing" className="btn btn-secondary">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
