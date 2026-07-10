import React from 'react';

const Solutions = () => {
  const solutions = [
    { img: '/icons/International-movers-and-packers-in-India.webp', title: 'International Moves', delay: '' },
    { img: '/icons/Domestic-Packers-And-Movers-in-India.webp', title: 'Domestic Shifting Services', delay: 'd1' },
    { img: '/icons/office-relocation-packers-and-movers-in-India.webp', title: 'Corporate Relocation Services', delay: 'd2' },
    { img: '/icons/vehicle-Transportation-services-in-India.webp', title: 'Warehouse Service', delay: 'd3' },
    { img: '/icons/vehicle-transfer-services-in-India.webp', title: 'Car & Bike Transportation', delay: 'd4' }
  ];

  return (
    <section className="mp-solutions" id="solutions">
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="mp-eyebrow sr vis" style={{ justifyContent: 'center' }}>Solutions</div>
          <h2 className="mp-stitle sr vis d1" style={{ textAlign: 'center' }}>Removal <span className="r">Solutions.</span></h2>
          <p className="mp-ssub sr vis d2" style={{ textAlign: 'center', margin: '14px auto 0', maxWidth: '480px' }}>Safeline Express Packers And Movers offers excellence to each of its clients.</p>
        </div>
        <div className="mp-sol-grid">
          {solutions.map((sol, i) => (
            <div key={i} className={`mp-si sr vis ${sol.delay}`}>
              <img src={sol.img} alt={sol.title} />
              <h5>{sol.title}</h5>
              <div className="mp-sil">
                <a href="#services">Read More</a>
                <span className="mp-sil-sep">|</span>
                <a href="#contact">Get Quote</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
