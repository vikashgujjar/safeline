'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_SECTION_IDS = ['home', 'about', 'services', 'branches', 'contact'];

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const header = document.getElementById('mainHeader');
      if (header) {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleNav = () => setIsNavOpen(!isNavOpen);

  const toggleDropdown = (e) => {
    // Only toggle on mobile screens
    if (window.innerWidth <= 960) {
      e.preventDefault();
      setIsDropdownOpen(!isDropdownOpen);
    }
  };

  const closeNav = () => {
    setIsNavOpen(false);
    setIsDropdownOpen(false);
  };

  return (
    <header className="mp-header" id="mainHeader">
      <div className="container">
        <div className="mp-header-inner">
          <div className="mp-logo">
            <Link href="#home">
              <img src="/img/safelineLogo.webp" alt="Safeline Express Packers And Movers" />
            </Link>
          </div>

          <ul className={`mp-navlist ${isNavOpen ? 'open' : ''}`} id="mpNav">
            <li className={activeSection === 'home' ? 'active' : ''}><Link href="#home" onClick={closeNav}>Home</Link></li>
            <li className={activeSection === 'about' ? 'active' : ''}><Link href="#about" onClick={closeNav}>About</Link></li>
            {/* <li className={isDropdownOpen ? 'open' : ''}> */}
            <li className={activeSection === 'services' ? 'active' : ''}>
              <Link href="#services" onClick={closeNav}>
                Services
                 {/* <i className={`fa-solid fa-angle-down ${isDropdownOpen ? 'rotate' : ''}`}></i> */}
              </Link>
              {/* <ul className="mp-drop">
                <li><Link href="#domestic-shifting-services" onClick={closeNav}>Domestic Shifting Services</Link></li>
                <li><Link href="#corporate-relocation-services" onClick={closeNav}>Corporate Relocation Services</Link></li>
                <li><Link href="#local-shifting-services" onClick={closeNav}>Local Shifting Services</Link></li>
                <li><Link href="#car-bike-transportation" onClick={closeNav}>Car &amp; Bike Transportation</Link></li>
                <li><Link href="#packing-unpacking-services" onClick={closeNav}>Packing Unpacking Services</Link></li>
                <li><Link href="#warehouse-service" onClick={closeNav}>Warehouse Service</Link></li>
              </ul> */}
            </li>
            <li className={activeSection === 'branches' ? 'active' : ''}><Link href="#branches" onClick={closeNav}>Our Branches</Link></li>
            <li className={activeSection === 'contact' ? 'active' : ''}><Link href="#contact" onClick={closeNav}>Contact Us</Link></li>
          </ul>

          <div className="mp-header-btns">
            <Link href="#contact" className="mp-hbtn mp-mobile-hide">
              Get Free Quote <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <button className="mp-burger" id="mpBurger" onClick={toggleNav} aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
