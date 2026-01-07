import React, { useEffect } from 'react';

const Modals = () => {
  useEffect(() => {
    // Auto-show modal after 6 seconds
    const timer = setTimeout(() => {
      if (window.$ && window.$.fn.modal) {
        window.$("#myModals").modal('show');
      }
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Brochure Download Modal */}
      <div id="myModal" className="modal fade" role="dialog">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title pop_align">Mention your whatsapp number to receive Brochure on whatsapp</h4>
              <button type="button" className="close" data-bs-dismiss="modal">×</button>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-user"></i></span>
                    <input className="form-control" name="fname" placeholder="Name" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-phone-square"></i></span>
                    <input type="text" className="form-control" name="mobile" placeholder="Mobile" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-envelope"></i></span>
                    <input type="email" className="form-control" name="email" placeholder="Email" />
                  </div>
                </div>
                <div className="pop_align">
                  <div className="form-group">
                    <input type="submit" name="save" className="btn btn-primary button1" value="Submit" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Site Visit Modal */}
      <div id="ganesh" className="modal fade" role="dialog">
        <div className="modal-dialog modal-sm">
          <div className="modal-content">
            <div className="modal-header">
              <button type="button" className="close" data-bs-dismiss="modal">×</button>
              <h4 className="modal-title">Schedule Site Visit</h4>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-user"></i></span>
                    <input className="form-control" name="fname" placeholder="Name *" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-phone-square"></i></span>
                    <input type="text" className="form-control" name="mobile" placeholder="Mobile *" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-calendar"></i></span>
                    <input type="date" className="form-control" name="date" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-map-marker"></i></span>
                    <textarea className="form-control" name="location" placeholder="Location *" required></textarea>
                  </div>
                </div>
                <div className="pop_align">
                  <div className="form-group">
                    <input type="submit" className="btn btn-primary button1" value="Submit" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Modal */}
      <div id="pricing" className="modal fade" role="dialog">
        <div className="modal-dialog modal-sm">
          <div className="modal-content">
            <div className="modal-header d-block">
              <button type="button" className="close float-right" data-bs-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">×</span>
              </button>
              <h5 className="modal-title text-center">Get Offer Price</h5>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-user"></i></span>
                    <input className="form-control" name="fname" placeholder="Name *" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <span className="input-group-addon"><i className="fa fa-phone-square"></i></span>
                    <input type="text" className="form-control" name="mobile" placeholder="Mobile *" pattern="[6789][0-9]{9}" required />
                  </div>
                </div>
                <div className="pop_align">
                  <div className="form-group">
                    <input type="submit" className="btn btn-primary" value="Submit" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Floor Plan Modal */}
      <div id="floorplan" className="modal fade" role="dialog">
        <div className="modal-dialog modal-sm">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">You are trying to download a big file, get it on Whatsapp</h4>
              <button type="button" className="close" data-bs-dismiss="modal" aria-hidden="true">×</button>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <div className="input-group">
                    <input className="form-control" name="fname" placeholder="Your Name*" required />
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <input type="text" className="form-control" name="mobile" placeholder="Mobile No*" pattern="[6789][0-9]{9}" required />
                  </div>
                </div>
                <div className="pop_align">
                  <div className="form-group">
                    <input type="submit" className="btn btn-primary button1" value="Submit" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interest Modal */}
      <div id="myModals" className="modal fade">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header d-block">
              <button type="button" className="close float-right" data-bs-dismiss="modal">
                <span>×</span>
              </button>
              <h5 className="modal-title text-center">Express Your Interest</h5>
            </div>
            <div className="modal-body">
              <div style={{display: 'flex', justifyContent: 'center'}}>
                <img src={require('../assets/images/showstopper-logo.webp')} alt="Satyam Metro Showstopper Logo" width="180" height="52" loading="lazy" title="Satyam Metro Showstopper Logo" />
              </div>
              <p className="modal-header-p">Please Enter Your Details To Learn More About This Project</p>
              <form>
                <div className="row">
                  <div className="form-group col-md-6">
                    <div className="input-group">
                      <input className="form-control" name="fname" placeholder="Name" required />
                    </div>
                  </div>
                  <div className="form-group col-md-6">
                    <div className="input-group">
                      <input type="text" className="form-control" name="mobile" placeholder="Mobile" pattern="[6789][0-9]{9}" required />
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <div className="input-group">
                    <input type="email" className="form-control" name="email" placeholder="Email" />
                  </div>
                </div>
                <div className="pop_align">
                  <div className="form-group">
                    <input type="submit" name="save" className="btn btn-primary button1" value="Submit" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modals;