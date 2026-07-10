import React from 'react';
import { COMPANY_NAME, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

const Footer = () => {
  return (
    <footer className="mp-footer">
      <div className="container">
        <div className="mp-footer-grid">
          <div className="mp-fcol">
            <h3>About Us</h3>
            <p style={{ textAlign: 'justify' }}>If you're planning to move, look no further than {COMPANY_NAME}. Feel free to contact us today to learn more about our services and how we can help make your move a success!</p>
            <ul className="mp-fcon">
              <li><i className="fa-solid fa-phone"></i><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
              <li><i className="fa-solid fa-location-dot"></i> Behind Olympic Complex, Jaipur — 302001, Rajasthan (India)</li>
            </ul>
          </div>
          <div className="mp-fcol">
            <h3>Important Links</h3>
            <ul className="mp-flinks">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#branches">Our Branches</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
            <div className="mp-showme">
              <a href="https://www.showmelocal.com/profile.aspx?bid=35628604"
                target="_blank">
                <img src="https://www.showmelocal.com/showmelocal-member-35628604"
                  style={{ width: '80px' }} alt="Best movers and packers in Jaipur" />
              </a>
            </div>
          </div>
          <div className="mp-fcol">
            <h3>Customer Service</h3>
            <ul className="mp-flinks">
              <li><a href="#domestic-shifting-services">Domestic Shifting Services</a></li>
              <li><a href="#corporate-relocation-services">Corporate Relocation Services</a></li>
              <li><a href="#local-shifting-services">Local Shifting Services</a></li>
              <li><a href="#car-bike-transportation">Car &amp; Bike Transportation</a></li>
              <li><a href="#packing-unpacking-services">Packing Unpacking Services</a></li>
              <li><a href="#warehouse-service">Warehouse Service</a></li>
            </ul>
          </div>
          <div className="mp-fcol">
            <h3>Gallery</h3>
            <ul className="mp-fgal">
              <li><a href="#"><img src="/img/instafeed/movers-and-packers-in-India.webp" alt="movers and packers in India" /></a></li>
              <li><a href="#"><img src="/img/instafeed/best-warehouse-service-in-India.webp" alt="best warehouse service in India" /></a></li>
              <li><a href="#"><img src="/img/instafeed/packing-moving-services-in-India.webp" alt="packing moving services in India" /></a></li>
              <li><a href="#"><img src="/img/instafeed/international-packer-and-movers-services-in-India.webp" alt="international" /></a></li>
              <li><a href="#"><img src="/img/instafeed/transportation-in-India.webp" alt="transportation" /></a></li>
              <li><a href="#"><img src="/img/instafeed/domestic-shifting-services-in-India.webp" alt="domestic" /></a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mp-fhr"></div>
      <div className="container">
        <div className="mp-fbot">
          <div className="mp-fcopy">
            <p>Copyright &copy; {new Date().getFullYear()} All rights reserved | {COMPANY_NAME} | <a href="https://www.futuretouch.in/" target="_blank">Designed & Developed by Future Touch</a></p>
          </div>
          <div className="mp-fsoc">
            <a href="https://www.facebook.com/p/Mountain-Packers-Movers-100090872461843/?locale=tl_PH" target="_blank"><i className="fa-brands fa-facebook"></i></a>
            <a href="https://x.com/PackersMountain" target="_blank"><i className="fa-brands fa-x-twitter"></i></a>
            <a href="https://www.instagram.com/mountainpackers/" target="_blank"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
