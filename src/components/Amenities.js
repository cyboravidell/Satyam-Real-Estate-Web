import React, { useEffect } from 'react';

const Amenities = () => {
  useEffect(() => {
    // Initialize Owl Carousel
    const initializeOwlCarousel = () => {
      if (window.$ && window.$.fn.owlCarousel) {
        window.$("#owl-demo").owlCarousel({
          autoPlay: 3000,
          items: 4,
          itemsDesktop: [1199, 3],
          itemsDesktopSmall: [979, 3],
        });
      }
    };

    const timer = setTimeout(initializeOwlCarousel, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="amenities" className="about-area1 pt-80">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="section-title text-center">
              <h2 className="title-secondary">Satyam Metro Showstopper Amenities </h2>
            </div>
          </div>
        </div>
        <div className="ro1w">
          <div id="owl-demo" className="owl-carousel">
            <div className="col-md-12">
              <div className="row">
                <div className="item">
                  <img src={require('../assets/images/indoorgames.webp')} className="img-responsive" loading="lazy" alt="Satyam Metro Showstopper Indoor Games" />
                  <p>Indoor Games</p>
                </div>
                <div className="item">
                  <img src={require('../assets/images/outgym.webp')} className="img-responsive" loading="lazy" alt="Gymnasium" />
                  <p>Outdoor Gym</p>
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="row">
                <div className="item">
                  <img src={require('../assets/images/swimmingpool.webp')} className="img-responsive" loading="lazy" alt="Swimming Pool" />
                  <p>Swimming Pool</p>
                </div>
                <div className="item">
                  <img src={require('../assets/images/clubhouse.webp')} className="img-responsive" loading="lazy" alt="Parking Spaces" />
                  <p>Club House</p>
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="row">
                <div className="item">
                  <img src={require('../assets/images/joggingtrack.webp')} className="img-responsive" loading="lazy" alt="Satyam Metro Showstopper commercial shops" />
                  <p>Jogging Track</p>
                </div>
                <div className="item">
                  <img src={require('../assets/images/seniorcitizencorner.webp')} className="img-responsive" loading="lazy" alt="Cyber Square Landscape Garden" />
                  <p>Senior Citizen Corner</p>
                </div>
              </div>
            </div>
            <div className="col-md-12">
              <div className="row">
                <div className="item">
                  <img src={require('../assets/images/kidsplayarea.webp')} className="img-responsive" loading="lazy" alt="Satyam Metro Showstopper Office" />
                  <p>Kids Play Area</p>
                </div>
                <div className="item">
                  <img src={require('../assets/images/spa.webp')} className="img-responsive" loading="lazy" alt="Workplace" />
                  <p>Spa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;