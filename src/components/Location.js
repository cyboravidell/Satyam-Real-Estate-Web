import React from 'react';

const Location = () => {
  return (
    <section id="location" className="about-area pt-70 pb-80">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="about-content1 mt-20 wow fadeInLeftBig">
              <div className="section-title">
                <h2 className="title-secondary">Location Details</h2>
                <p>Strategically located in Sector 20, Kharghar — where every destination is within effortless reach via rail, metro, expressway, and airport routes.</p>
              </div>
              
              <div className="row">
                <div className="col-lg-12 mb-30">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7542.623461341808!2d73.07299!3d19.050027!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c21ba0867669%3A0xf387f2b26e73eb8!2sSector%2020%2C%20Kharghar%2C%20Navi%20Mumbai%2C%20Maharashtra%20410210!5e0!3m2!1sen!2sin!4v1761633051745!5m2!1sen!2sin" 
                    height="460" 
                    style={{border: 0, width: '100%'}} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Satyam Metro Showstopper Location"
                  ></iframe>
                </div>
                
                <div className="col-lg-4 form-title">
                  <h3>Connectivity</h3>
                  <ul>
                    <li>Kharghar Railway Station – 5 mins</li>
                    <li>Belapur CBD Railway Station – 10 mins</li>
                    <li>Upcoming Kharghar Metro Station – 3 mins</li>
                    <li>Proposed Navi Mumbai International Airport – 20 mins</li>
                  </ul>
                </div>
                
                <div className="col-lg-4 form-title">
                  <h3>Top Education Institutes</h3>
                  <ul>
                    <li>Ryan International School – 5 mins</li>
                    <li>DAV International School – 7 mins</li>
                    <li>Apeejay School – 10 mins</li>
                    <li>ITM Business School – 5 mins</li>
                    <li>NMIMS Navi Mumbai – 10 mins</li>
                    <li>NIFT Mumbai – 8 mins</li>
                  </ul>
                </div>
                
                <div className="col-lg-4 form-title">
                  <h3> Healthcare Access</h3>
                  <ul>
                    <li>Tata Memorial Hospital (Kharghar) – 5 mins</li>
                    <li>MGM Hospital – 7 mins</li>
                    <li>Mitr Hospital – 6 mins</li>
                    <li>Motherhood Hospital – 10 mins</li>
                  </ul>
                </div>

                <div className="col-lg-4 form-title">
                  <h3> Shopping & Entertainment</h3>
                  <ul>
                    <li>Little World Mall – 5 mins</li>
                    <li>Glomax Mall – 7 mins</li>
                    <li>Central Park – 3 mins</li>
                    <li>ISKCON Temple – 5 mins</li>
                    <li>Golf Course – 5 mins</li>
                  </ul>
                </div>

                <div className="col-lg-4 form-title">
                  <h3> Road Connectivity</h3>
                  <ul>
                    <li>Mumbai–Pune Expressway – Quick Access</li>
                    <li>Sion–Panvel Highway – 10 mins</li>
                    <li>Close to Belapur & Taloja MIDC</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;