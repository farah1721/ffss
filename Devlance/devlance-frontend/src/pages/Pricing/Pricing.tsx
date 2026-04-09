import React from 'react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Starter',
      price: 999,
      period: 'month',
      description: 'Perfect for small projects and startups',
      features: ['1 Web Application', '5 Pages', 'Responsive Design', 'Basic SEO', '1 Month Support'],
      popular: false
    },
    {
      name: 'Professional',
      price: 2499,
      period: 'month',
      description: 'Ideal for growing businesses',
      features: ['3 Web Applications', 'Unlimited Pages', 'Advanced Features', 'Full SEO Package', 'API Integration', '3 Months Support'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: 4999,
      period: 'month',
      description: 'For large-scale applications',
      features: ['Unlimited Applications', 'Custom Development', 'Dedicated Team', 'Priority Support', 'Cloud Infrastructure', '12 Months Support'],
      popular: false
    }
  ];

  return (
    <div className="page" style={{ padding: '5rem 0' }}>
      <div className="container">
        <div className="section-title">
          <h1 className="gradient-text">Pricing Plans</h1>
          <p>Choose the perfect plan for your needs</p>
        </div>

        <div className="grid grid-3" style={{ marginTop: '3rem' }}>
          {plans.map((plan, index) => (
            <div key={index} className={`card ${plan.popular ? 'gradient-border' : ''}`} style={{ padding: plan.popular ? '0' : '2rem' }}>
              <div style={plan.popular ? { padding: '2rem' } : {}}>
                {plan.popular && (
                  <span style={{ 
                    background: 'var(--gradient-primary)', 
                    color: '#FFFFFF', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '20px', 
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    MOST POPULAR
                  </span>
                )}
                <h3 style={{ marginTop: plan.popular ? '1rem' : '0' }}>{plan.name}</h3>
                <div style={{ margin: '1.5rem 0' }}>
                  <span style={{ fontSize: '3rem', fontWeight: '700' }} className="gradient-text">
                    ${plan.price}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>/{plan.period}</span>
                </div>
                <p>{plan.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '2rem 0' }}>
                  {plan.features.map((feature, i) => (
                    <li key={i} style={{ padding: '0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--primary-red)' }}>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
