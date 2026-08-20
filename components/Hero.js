'use client';
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import Script from 'next/script';
import { COMPANY_NAME } from '@/lib/site';

const Hero = () => {
  const [loader, setLoader] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    S_name: '',
    S_email: '',
    S_phone: '',
    Location_form: '',
    Location_to: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.S_name.trim()) newErrors.S_name = 'Full name is required';
    if (!formData.S_email.trim()) {
      newErrors.S_email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.S_email)) {
      newErrors.S_email = 'Please enter a valid email';
    }
    if (!formData.S_phone.trim()) newErrors.S_phone = 'Phone number is required';
    if (!formData.Location_form.trim()) newErrors.Location_form = 'Pickup location is required';
    if (!formData.Location_to.trim()) newErrors.Location_to = 'Drop location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      Swal.fire({
        icon: 'error',
        title: 'Validation Error',
        text: 'Please fill in all required fields correctly.',
        confirmButtonColor: '#d33',
      });
      return;
    }

    setLoader(true);

    const form = e.currentTarget;
    const formDataEntries = new FormData(form);
    const data = Object.fromEntries(formDataEntries.entries());

    const payload = {
      company: COMPANY_NAME,
      company_name: COMPANY_NAME,
      name: data.S_name || '',
      phone: data.S_phone || '',
      email: data.S_email || 'N/A',
      serviceType: 'Hero Quote Form',
      message: `Moving From: ${data.Location_form || ''}\nMoving To: ${data.Location_to || ''}\nMessage: ${data.message || ''}`,
      mail_to: 'bhrigugujjar@gmail.com',
    };

    try {
      const response = await fetch('https://mail.futuretouch.org/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        form.reset();
        setFormData({
          S_name: '',
          S_email: '',
          S_phone: '',
          Location_form: '',
          Location_to: '',
          message: '',
        });
        window.location.href = '/thank-you';
      } else {
        Swal.fire('Error', 'Failed to send message. Please try again.', 'error');
      }
    } catch (error) {
      console.error(error);
      Swal.fire('Error', 'Something went wrong!', 'error');
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    const initOwl = () => {
      const $ = window.jQuery;
      if ($ && $('.hero-slider').length && $.fn.owlCarousel) {
        $('.hero-slider').owlCarousel({
          items: 1,
          loop: true,
          autoplay: true,
          autoplayTimeout: 6000,
          animateOut: 'fadeOut',
          animateIn: 'fadeIn',
          nav: false,
          dots: true,
          smartSpeed: 800
        });
      } else {
        // Retry in 500ms if not ready
        setTimeout(initOwl, 500);
      }
    };

    initOwl();
  }, []);

  return (
    <section className="mp-hero" id="home">
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="hero-slider-wrapper">
        <div className="owl-carousel owl-theme hero-slider">
          <div className="item">
            <img src="/img/banner1.webp" alt="best packers and movers in India" />
          </div>
          <div className="item">
            <img src="/img/banner2.webp" alt="packers and movers near me" />
          </div>
          <div className="item">
            <img src="/img/banner1.webp" alt="Safeline Express packers and movers" />
          </div>
        </div>
      </div>
      <div className="mp-hero-ov">
        <div className="container">
          <div className="mp-hero-content-grid">
            <div className="mp-hc">
              <div className="mp-hpill"><span className="dot"></span> India's Trusted Since 2007</div>
              <h1 className="mp-htitle">
                <span className="solid">We Move</span>
                <span className="outline">What</span>
                <span className="solid">Matters.</span>
              </h1>
              <p className="mp-hsub">Safeline Express Packers And Movers — delivering safe, affordable, and stress-free
                relocation services across India. Local, domestic, international &amp; vehicle shifting.</p>
              <div className="mp-hbtns">
                <a href="#contact" className="mp-btn-red">Get Free Quote &#8594;</a>
                <a href="#services" className="mp-btn-wh">Our Services</a>
              </div>
            </div>
            <div className="mp-hero-form-wrap">
              <div className="mp-qbox sr vis">
                <h3>Get A Free Quote</h3>
                <p className="qs">Tell us about your move — we respond instantly.</p>
                <form className="quote-form" onSubmit={handleSubmit}>
                  <div className="mp-field">
                    <input
                      type="text"
                      name="S_name"
                      placeholder="Your Full Name"
                      value={formData.S_name}
                      onChange={handleChange}
                      style={errors.S_name ? { borderColor: 'red' } : {}}
                    />
                  </div>
                  <div className="mp-row2">
                    <div className="mp-field">
                      <input
                        type="email"
                        name="S_email"
                        placeholder="Email Address"
                        value={formData.S_email}
                        onChange={handleChange}
                        style={errors.S_email ? { borderColor: 'red' } : {}}
                      />
                    </div>
                    <div className="mp-field">
                      <input
                        type="tel"
                        name="S_phone"
                        placeholder="Phone Number"
                        value={formData.S_phone}
                        onChange={handleChange}
                        style={errors.S_phone ? { borderColor: 'red' } : {}}
                      />
                    </div>
                  </div>
                  <div className="mp-row2">
                    <div className="mp-field">
                      <input
                        type="text"
                        name="Location_form"
                        placeholder="Moving From"
                        value={formData.Location_form}
                        onChange={handleChange}
                        style={errors.Location_form ? { borderColor: 'red' } : {}}
                      />
                    </div>
                    <div className="mp-field">
                      <input
                        type="text"
                        name="Location_to"
                        placeholder="Moving To"
                        value={formData.Location_to}
                        onChange={handleChange}
                        style={errors.Location_to ? { borderColor: 'red' } : {}}
                      />
                    </div>
                  </div>
                  <div className="mp-field">
                    <textarea
                      name="message"
                      placeholder="Your Message..."
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                  <button type="submit" disabled={loader} className="mp-submit">
                    {loader ? 'Sending...' : 'Send My Request →'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = `
  .hero-slider-wrapper {
    // position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
  }
  .hero-slider, .hero-slider .item, .hero-slider .item img {
    height: 100vh;
    width: 100%;
    object-fit: cover;
  }
  .mp-hero {
    position: relative;
    overflow: hidden;
  }
`;

export default Hero;
