import React from 'react';
import { COMPANY_NAME } from '@/lib/site';

const About = () => {
  return (
    <section className="mp-about" id="about">
      <div className="container">
        <div className="mp-about-grid">
          <div className="mp-about-vis sr vis" style={{ height: '100%' }}>
            <img src="/img/about/house.webp" alt="Safeline Express Packers And Movers Move"
              style={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 60px rgba(11,42,91,0.1)', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
          </div>
          <div className="mp-atxt">
            <div className="mp-eyebrow sr vis">About Us</div>
            <h1 className="sr vis d1">Packers &amp; Movers<br /><span className="r">Services In India</span></h1>
            <p className="sr vis d2">{COMPANY_NAME} offers the <strong>best packers and movers services in
              India</strong>. We deal in local shifting, international shifting, car &amp; bike
              transportation, and warehouse services. With years of experience, we've helped thousands move
              homes, offices, and vehicles across the country.</p>
            <p className="sr vis d3">We understand that moving can be stressful. That's why we provide the best possible
              services at affordable prices. Whether you're moving locally, domestically, or internationally —
              we ensure your belongings are transported safely. We are the best <strong>packers and movers in
                India</strong>.</p>
            <div className="mp-mv sr vis d4">
              <div className="mp-mvc">
                <h5>Our Mission</h5>
                <p>Provide innovative, reliable moving solutions backed by professionals committed to the
                  highest customer satisfaction.</p>
              </div>
              <div className="mp-mvc">
                <h5>Our Vision</h5>
                <p>Become the world's leading provider of cargo and logistics services with customized
                  solutions for diverse client needs.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
