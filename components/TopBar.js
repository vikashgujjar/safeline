import React from 'react';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/site';

const TopBar = () => {
  return (
    <div className="mp-topbar">
      <div className="container">
        <div className="mp-tb-left">
          <a href={`tel:${PHONE_TEL}`}><i className="fa-solid fa-phone"></i> {PHONE_DISPLAY}</a>
        </div>
        <div className="mp-tb-right">
          <div className="mp-tb-msg">
            <marquee style={{ color: 'var(--amber)', fontWeight: 'bold' }}>Welcome to Safeline Express Packers And Movers in India</marquee>
          </div>
          <div className="mp-tb-social">
            <a href="https://www.facebook.com/p/Mountain-Packers-Movers-100090872461843/?locale=tl_PH" target="_blank"><i className="fa-brands fa-facebook"></i></a>
            <a href="https://x.com/PackersMountain" target="_blank"><i className="fa-brands fa-x-twitter"></i></a>
            <a href="https://www.instagram.com/mountainpackers/" target="_blank"><i className="fa-brands fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
