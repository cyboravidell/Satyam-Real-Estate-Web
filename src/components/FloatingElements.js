import React from 'react';

const FloatingElements = () => {
  return (
    <>
      {/* WhatsApp Button */}
      <div id="apDiv2">
        <a href="https://wa.me/919082164514?text=Hi..%20I%20am%20interested%20in%20Satyam%20Metro%20Mentionz%20Kharghar%20Project.%20Please%20help%20me%20with%20the%20details.%20Thanks!" target="_blank" rel="noopener noreferrer">
          <img src={require('../assets/images/whatsapp44.svg')} width="50" className="apDiv1 lazyload" title="Satyam Metro Showstopper" alt="Satyam Metro Showstopper Kharghar" loading="lazy" />
        </a>
      </div>

      {/* Mobile Site Visit Button */}
      <div id="apDiv4">
        <div className="apDiv4-call" data-bs-toggle="modal" data-bs-target="#ganesh">
          <i className="fa fa-car faa-tada animated"></i> Site Visit
        </div>
      </div>

      {/* Mobile Call Button */}
      <div id="apDiv5">
        <div className="apDiv5-call">
          <a href="tel:+919082164514">
            <i className="fa fa-phone faa-tada animated"></i> +91 9082164514
          </a>
        </div>
      </div>

      {/* Right Container for Desktop */}
      <div className="col-lg-3 right-container sl">
        <div className="row">
          <div className="site">
            <a href="#" data-bs-toggle="modal" className="tell-btn" data-bs-target="#myModals">+91 90821 64514</a>
            <a href="#" data-bs-toggle="modal" className="requestcall" data-bs-target="#myModals">Request Call Back</a>
          </div>
          <div className="sliderform1">
            <p>Pre-Register here for Best Offers</p>
            <form>
              <div className="form-group">
                <input className="form-control" name="fname" placeholder="Name" required />
              </div>
              <div className="form-group">
                <input type="email" className="form-control" name="email" placeholder="Email" required />
              </div>
              <div className="form-group">
                <input type="text" className="form-control" name="mobile" placeholder="Mobile" required />
              </div>
              <div className="pop_align">
                <div className="form-group">
                  <input type="submit" name="save" className="btn btn-primary button1" value="Submit" />
                </div>
              </div>
            </form>
            <div className="sliderformhr"></div>
            <div className="form-title">
              {/* Additional form content can be added here */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FloatingElements;