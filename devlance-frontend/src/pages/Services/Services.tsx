import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      id: 'web-dev',
      icon: '💻',
      title: 'Web Development',
      description: 'Custom web applications built with React, Angular, Vue.js, and modern frameworks.',
      features: ['Responsive Design', 'Progressive Web Apps', 'E-commerce Solutions', 'CMS Development']
    },
    {
      id: 'mobile-dev',
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps for iOS and Android.',
      features: ['React Native', 'Flutter', 'Native iOS/Android', 'App Store Deployment']
    },
    {
      id: 'cloud',
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services.',
      features: ['AWS', 'Azure', 'Google Cloud', 'Cloud Migration']
    },
    {
      id: 'devops',
      icon: '⚙️',
      title: 'DevOps & CI/CD',
      description: 'Automated deployment pipelines and infrastructure as code.',
      features: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD']
    },
    {
      id: 'database',
      icon: '🗄️',
      title: 'Database Design',
      description: 'Robust database architecture and optimization.',
      features: ['PostgreSQL', 'MongoDB', 'Redis', 'Database Migration']
    },
    {
      id: 'security',
      icon: '🛡️',
      title: 'Security & Compliance',
      description: 'Enterprise-grade security and compliance solutions.',
      features: ['Penetration Testing', 'GDPR Compliance', 'Security Audits', 'Data Encryption']
    }
  ];

  return (
    <div className="page" style={{ padding: '5rem 0' }}>
      <div className="container">
        <div className="section-title">
          <h1 className="gradient-text">Our Services</h1>
          <p>Comprehensive digital solutions for modern businesses</p>
        </div>

        <div className="grid grid-2" style={{ gap: '2rem', marginTop: '3rem' }}>
          {services.map((service) => (
            <div key={service.id} id={service.id} className="card" style={{ padding: '2.5rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                {service.icon}
              </div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul style={{ listStyle: 'none', padding: 0, marginTop: '1.5rem' }}>
                {service.features.map((feature, index) => (
                  <li key={index} style={{ padding: '0.5rem 0', color: 'var(--text-secondary)' }}>
                    ✓ {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
