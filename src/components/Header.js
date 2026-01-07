import React, { useEffect } from 'react';

const Header = () => {
  useEffect(() => {
    // Initialize carousel and other jQuery functionality
    const initializeCarousel = () => {
      if (window.$ && window.$.fn.carousel) {
        window.$('#carouselExampleControls').carousel({
          interval: 5000,
          ride: 'carousel'
        });
        window.$('#carouselExampleControls1').carousel({
          interval: 5000,
          ride: 'carousel'
        });
      }
    };

    // Initialize navbar functionality
    const initializeNavbar = () => {
      if (window.$) {
        window.$(".navbar-nav a").on("click", function() {
          window.$(".navbar-collapse").removeClass("show");
        });
        
        window.$(".navbar-toggler").on("click", function() {
          window.$(this).toggleClass("active");
        });
        
        window.$(".navbar-nav a").on("click", function() {
          window.$(".navbar-toggler").removeClass("active");
        });
      }
    };

    const timer = setTimeout(() => {
      initializeCarousel();
      initializeNavbar();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="left-container">
      <header className="header-area">
        <div className="navbar-area left-container sticky">
          <div className="row">
            <div className="container-fluid">
              <div className="row1">
                <div className="col-lg-12">
                  <nav className="navbar navbar-expand-lg">
                    <a className="navbar-brand" href="#home">
                      <img src={require('../assets/images/showstopper-logo.webp')} alt="Satyam Metro Showstopper Logo" title="Satyam Metro Showstopper" width="180" height="56" loading="lazy" />
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                      <span className="toggler-icon"></span>
                      <span className="toggler-icon"></span>
                      <span className="toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse sub-menu-bar" id="navbarSupportedContent">
                      <ul id="nav" className="navbar-nav ml-auto">
                        <li className="nav-item active">
                          <a className="page-scroll" href="#home"><i className="fa fa-home"></i> Home</a>
                        </li>
                        <li className="nav-item">
                          <a className="page-scroll" href="#about"><i className="fa fa-info-circle"></i> About</a>
                        </li>
                        <li className="nav-item">
                          <a className="page-scroll" href="#price"><b>₹</b> Price</a>
                        </li>
                        <li className="nav-item">
                          <a className="page-scroll" href="#amenities"><i className="fa fa-tree"></i> Amenities</a>
                        </li>
                        <li className="nav-item">
                          <a className="page-scroll" href="#plans"><i className="fa fa-building"></i> Floor Plan</a>
                        </li>
                        <li className="nav-item">
                          <a className="page-scroll" href="#location"><i className="fa fa-road font-weight-bold nav-icon"></i> Location</a>
                        </li>
                      </ul>
                    </div>
                    <div className="navbar-btn d-none d-sm-inline-block">
                      <button className="main-btn" data-bs-toggle="modal" data-bs-target="#myModal"><i className="fa fa-download animated"></i> BROCHURE</button>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div id="home" className="header-hero bg_cover" style={{paddingTop: '60px'}}>
          <div className="">
            <div id="carouselExampleControls" className="carousel slide sl_desktop" data-bs-ride="carousel">
              <div className="carousel-inner sl_desktop">
                <div className="carousel-item active">
                  <img src={require('../assets/images/s1.webp')} width="1200" height="500" className="itemimg img-responsive" alt="Satyam Metro Showstopper Kharghar" title="Satyam Metro Showstopper" />
                </div>
                <div className="carousel-item">
                  <img src={require('../assets/images/s2.webp')} width="1200" height="500" className="itemimg img-responsive" alt="Satyam Metro Showstopper Kharghar" title="Satyam Metro Showstopper" />
                </div>
              </div>
              <a className="carousel-control-prev" href="#carouselExampleControls" role="button" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="sr-only">Previous</span>
              </a>
              <a className="carousel-control-next" href="#carouselExampleControls" role="button" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="sr-only">Next</span>
              </a>
            </div>
            
            <div id="carouselExampleControls1" className="carousel slide sl_mobile" data-bs-ride="carousel">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={require('../assets/images/s1-mobile.webp')} alt="Satyam Metro Showstopper Mobile" className="" height="340" width="768" />
                </div>
                <div className="carousel-item">
                  <img src={require('../assets/images/s2-mobile1.webp')} alt="Satyam Metro Showstopper Mobile" className="d-block lazyloaded" height="340" width="768" />
                </div>
              </div>
              <a className="carousel-control-prev" href="#carouselExampleControls1" role="button" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="sr-only">Previous</span>
              </a>
              <a className="carousel-control-next" href="#carouselExampleControls1" role="button" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="sr-only">Next</span>
              </a>
            </div>
          </div>
          
          <div id="fit-content">
            <p className="top-patch">Launching Soon</p>
            <div className="project-info">
              <span className="project-name">Satyam Metro Showstopper</span><br />
              <span className="project-developer">By Satyam Metro Group </span> <br />
              <span className="project-location">at Sector 20, Kharghar</span>
            </div>
            
            <div className="project-booking-info">
              <div className="project-border button1">
                <p className="project-booking-amount button2">
                  ◆ <strong>EOI Offer 7X return</strong><br />
                  ◆ <strong>EOI 2 BHK 2 Lakh</strong>
                </p>
              </div>
            </div>
            <div className="project-configuration-details">
              <p>2, 3 & 4 BHK Luxuries Apartments</p>
            </div>
            <div className="project-price-p"><small>₹ </small> On Request <small></small></div>
            <div className="project-enquiry">
              <button data-bs-toggle="modal" className="btn btn-primary button1" data-bs-target="#myModals">Download Brochure</button>
            </div>
          </div>
        </div>
      </header>

      <div className="contact_div form_mob">
        <div className="container">
          <div className="row1">
            <div>
              <h4 className="form_mob_title pt-20 pb-20">Pre-Register here for Best Offers</h4>
              <form>
                <div className="form-group">
                  <input type="text" className="form-control form_mob_field" name="fname" placeholder="Name" required />
                </div>
                <div className="form-group">
                  <input type="email" className="form-control form_mob_field" name="email" placeholder="Email" />
                </div>
                <div className="form-group">
                  <input type="text" className="form-control form_mob_field" name="mobile" placeholder="Mobile" required />
                </div>
                <div className="pop_align">
                  <div className="form-group">
                    <input type="submit" name="save" className="btn btn-primary" value="Submit" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;