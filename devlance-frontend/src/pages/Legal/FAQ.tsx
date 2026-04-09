import React from 'react';

export const FAQ: React.FC = () => {
  const faqs = [
    { q: 'What services do you offer?', a: 'We offer web development, mobile development, cloud solutions, and DevOps services.' },
    { q: 'How long does a project take?', a: 'Project timelines vary based on complexity, typically ranging from 4-12 weeks.' },
    { q: 'Do you provide support after launch?', a: 'Yes, we offer ongoing support and maintenance packages.' },
    { q: 'What technologies do you use?', a: 'We use modern technologies including React, Node.js, Python, AWS, and more.' }
  ];

  return (
    <div className="page" style={{ padding: '5rem 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 className="gradient-text">Frequently Asked Questions</h1>
        <div style={{ marginTop: '3rem' }}>
          {faqs.map((faq, i) => (
            <div key={i} className="card" style={{ marginBottom: '1.5rem' }}>
              <h3>{faq.q}</h3>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Privacy: React.FC = () => (
  <div className="page" style={{ padding: '5rem 0' }}>
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 className="gradient-text">Privacy Policy</h1>
      <div style={{ marginTop: '2rem', lineHeight: '1.8' }}>
        <h3>Information We Collect</h3>
        <p>We collect information you provide directly to us, including name, email, and project details.</p>
        
        <h3>How We Use Your Information</h3>
        <p>We use your information to provide services, communicate with you, and improve our offerings.</p>
        
        <h3>Data Security</h3>
        <p>We implement appropriate security measures to protect your personal information.</p>
      </div>
    </div>
  </div>
);

export const Terms: React.FC = () => (
  <div className="page" style={{ padding: '5rem 0' }}>
    <div className="container" style={{ maxWidth: '800px' }}>
      <h1 className="gradient-text">Terms & Conditions</h1>
      <div style={{ marginTop: '2rem', lineHeight: '1.8' }}>
        <h3>Agreement to Terms</h3>
        <p>By accessing our services, you agree to be bound by these terms and conditions.</p>
        
        <h3>Services</h3>
        <p>We provide software development and consulting services as described on our website.</p>
        
        <h3>Intellectual Property</h3>
        <p>All content and materials are owned by Devlance and protected by copyright laws.</p>
      </div>
    </div>
  </div>
);

export default FAQ;
