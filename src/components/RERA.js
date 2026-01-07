import React from 'react';

const RERA = () => {
  return (
    <section className="about-area pt-30">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 order-lg-last text-center">
            <div className="about-content11 mt-20 mb-20">
              <div className="section-title">
                <h4 className="title-secondary">RERA Number</h4>
              </div>
              <div className="col-md-12">
                <p>This project is RERA registered - <a href="https://maharera.maharashtra.gov.in" className="text-underline" target="_blank" rel="noopener noreferrer">maharera.maharashtra.gov.in</a></p>
              </div>
              <div className="row justify-content-center">
                <div className="col-lg-2 col-sm-3 col-3-ame">
                  {/* RERA QR Code or additional info can be added here */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RERA;