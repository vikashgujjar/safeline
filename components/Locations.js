import React from 'react';

const Locations = () => {
  const locations = ['Jaipur'];

  return (
    <section className="mp-locs" id="coverage">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center' }}>
          <div className="mp-eyebrow sr vis" style={{ justifyContent: 'center' }}>Pan India Presence</div>
          <h2 className="mp-stitle sr vis d1" style={{ textAlign: 'center' }}>Our Services <span className="r">In India.</span></h2>
        </div>
        <div className="mp-locs-grid">
          {locations.map((loc, i) => (
            <div key={i} className={`mp-loc sr vis ${i % 4 === 1 ? 'd1' : i % 4 === 2 ? 'd2' : i % 4 === 3 ? 'd3' : ''}`}>
              <a href="#contact">
                <i className="bx bx-location-plus"></i>
                <span>Packers and Movers in {loc}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Locations;
