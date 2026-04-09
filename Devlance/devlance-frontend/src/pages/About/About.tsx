import React from 'react';

import { Lightbulb, Star, ShieldCheck, Users } from 'lucide-react';

const About: React.FC = () => {

  const lightPink = '#FFF6F8FF';

  const darkPink = '#F5DDE2FF';

  return (
      <div>

        {/* Hero - Light Pink */}
        <div style={{ background: lightPink, padding: '5rem 0' }}>
          <div className="section-title">
            <h1 className="gradient-text">Building the Future of Technology</h1>
            <p>

              We're a team of passionate innovators dedicated to transforming businesses through technology.
            </p>
          </div>
        </div>

        {/* Our Story - Dark Pink */}
        <section style={{ background: darkPink, padding: '5rem 0' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#C81D3A' }}>

              Our Story
            </h2>

            <div style={{

              maxWidth: '900px',

              margin: '0 auto',

              lineHeight: '1.9',

              color: '#222',

              textAlign: 'center'

            }}>
              <p>

                Our journey began with a simple idea: to create something meaningful, useful, and impactful.

                As a team, we came together with different skills and perspectives, united by a shared passion

                for innovation and problem-solving.
              </p>

              <p style={{ marginTop: '1rem' }}>

                Through collaboration, challenges, and continuous learning, we turned our idea into reality.

                Every line of code reflects our dedication and teamwork.
              </p>

              <p style={{ marginTop: '1rem' }}>

                This project represents our growth, creativity, and commitment to building solutions that make a difference.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision - Light Pink */}
        <section style={{ background: lightPink, padding: '5rem 0' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#C81D3A' }}>

              Mission & Vision
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '20px' }}>
              <div className="card">
                <h3>Mission</h3>
                <p style={{ color: '#C81D3A' }}>

                  To empower businesses with cutting-edge technology solutions.
                </p>
              </div>

              <div className="card">
                <h3>Vision</h3>
                <p style={{ color: '#C81D3A' }}>

                  To be the world's most trusted partner for digital transformation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values - Dark Pink */}
        <section style={{ background: darkPink, padding: '5rem 0' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#C81D3A' }}>

              Core Values
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '20px' }}>

              <div className="card" style={{ textAlign: 'center' }}>
                <Lightbulb size={40} style={{ color: '#C81D3A' }} />
                <h4>Innovation</h4>
                <p>Creative solutions</p>
              </div>

              <div className="card" style={{ textAlign: 'center' }}>
                <Star size={40} style={{ color: '#C81D3A' }} />
                <h4>Quality</h4>
                <p>High standards</p>
              </div>

              <div className="card" style={{ textAlign: 'center' }}>
                <ShieldCheck size={40} style={{ color: '#C81D3A' }} />
                <h4>Integrity</h4>
                <p>Transparency</p>
              </div>

              <div className="card" style={{ textAlign: 'center' }}>
                <Users size={40} style={{ color: '#C81D3A' }} />
                <h4>Collaboration</h4>
                <p>Teamwork</p>
              </div>

            </div>
          </div>
        </section>

        {/* Team - Light Pink */}
        <section style={{ background: lightPink, padding: '5rem 0' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#C81D3A' }}>

              Meet Our Team
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' }}>

              <div className="card" style={{ textAlign: 'center' }}>
                <h3>Razan Al Shaer</h3>
                <p style={{ color: '#C81D3A' }}>Full Stack Developer</p>
                <p style={{ marginTop: '1rem' }}>
                  Passionate about building scalable and efficient solutions.                 </p>
              </div>               <div className="card" style={{ textAlign: 'center' }}>
              <h3>Sadeen Shahin</h3>
              <p style={{ color: '#C81D3A' }}>Frontend Developer</p>
              <p style={{ marginTop: '1rem' }}>
                Focused on creating modern and responsive user interfaces.                 </p>               </div>               <div className="card" style={{ textAlign: 'center' }}>                 <h3>Farah Al Fawadleh</h3>                 <p style={{ color: '#C81D3A' }}>UI/UX Designer</p>                 <p style={{ marginTop: '1rem' }}>                   Dedicated to delivering clean and user-friendly designs.                 </p>               </div>             </div>           </div>         </section>       </div>   ); }; export default About;
