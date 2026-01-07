import React from 'react';

const FloorPlans = () => {
  return (
    <section id="plans" className="services-area pt-80 pb-80 lazyload">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="section-title text-center">
              <h2 className="title-secondary">
                Satyam Metro Showstopper Floor Plans
              </h2>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div className="single-testimonial1 mt-30 pop_align costing">
                <a href="#" data-bs-toggle="modal" data-bs-target="#myModals">
                  <img src={require('../assets/images/layout.webp')} loading="lazy" className="img-responsive lazyloaded" alt="Satyam Metro Showstopper Kharghar Floor Plan" title="Satyam Metro Showstopper" />
                </a>
                <button data-bs-toggle="modal" className="btn btn-primary mt-20 button1" data-bs-target="#pricing">View layout Plan</button>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="single-testimonial1 mt-30 pop_align costing">
                <a href="#" data-bs-toggle="modal" data-bs-target="#myModals">
                  <img src={require('../assets/images/2bhk.webp')} loading="lazy" className="img-responsive lazyloaded" title="Satyam Metro Showstopper" alt="Satyam Metro Showstopper Floor Plan" />
                </a>
                <button data-bs-toggle="modal" className="btn btn-primary mt-20 button1" data-bs-target="#pricing">View Floor Plan </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlans;