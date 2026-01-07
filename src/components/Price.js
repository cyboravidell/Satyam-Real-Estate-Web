import React from 'react';

const Price = () => {
  return (
    <section id="price" className="about-area1 pt-80 lazyload">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5">
            <div className="section-title text-center pb1-40">
              <h3 className="title-secondary">Satyam Metro Showstopper Price & Plan<span></span></h3>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 col-lg-8">
            <table className="table table-striped table-borderless border tablebor micro-price-table table-pricing">
              <thead>
                <tr>
                  <th scope="col" className="border-bottom-0 mb-w">Type</th>
                  <th scope="col" className="border-bottom-0 mb-w">Carpet Area</th>
                  <th scope="col" className="border-bottom-0 border-right-0">Price</th>
                  <th scope="col"></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="price-type">2 BHK</td>
                  <td className="price-carpet"> 900 to 1000 Sq.ft <small className="d-inline-block d-md-none">(Carpet Area)</small></td>
                  <td className="price-amt"><i className="mi mi-rs-light"></i> ₹ On Request</td>
                  <td>
                    <button className="btn btn-sm btn-info" data-bs-toggle="modal" data-bs-target="#pricing">Price Breakup</button>
                  </td>
                </tr>
                <tr>
                  <td className="price-type">3 BHK </td>
                  <td className="price-carpet"> 1400 to 1550 Sq.ft<small className="d-inline-block d-md-none">(Carpet Area)</small></td>
                  <td className="price-amt"><i className="mi mi-rs-light"></i> On Request</td>
                  <td>
                    <button className="btn btn-sm btn-info" data-bs-toggle="modal" data-bs-target="#pricing">Price Breakup</button>
                  </td>
                </tr>
                <tr>
                  <td className="price-type">4 BHK </td>
                  <td className="price-carpet"> 2300 to 2500 Sq.ft<small className="d-inline-block d-md-none">(Carpet Area)</small></td>
                  <td className="price-amt"><i className="mi mi-rs-light"></i> On Request</td>
                  <td>
                    <button className="btn btn-sm btn-info" data-bs-toggle="modal" data-bs-target="#pricing">Price Breakup</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="col-lg-4 col-sm-12">
            <div className="single-testimonial1 pop_align">
              <a href="#" data-bs-toggle="modal" data-bs-target="#myModals">
                <img src={require('../assets/images/costing.webp')} loading="lazy" className="costing img-responsive" alt="Satyam Metro Showstopper" title="Satyam Metro Showstopper CostSheet" />
              </a>
              <button data-bs-toggle="modal" className="btn btn-primary button1 mt-20 mb-20" data-bs-target="#pricing">Complete Costing Details</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Price;