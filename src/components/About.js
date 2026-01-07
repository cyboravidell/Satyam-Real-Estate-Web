import React from 'react';

const About = () => {
  return (
    <section id="about" className="about-area1 lazyload">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="mt-20 mb-40 about-content1">
              <div className="section-title text-center">
                <h1 className="title title-color">Satyam Metro Showstopper</h1>
              </div>
              <div className="row">
                <div className="col-lg-9">
                  <p>Welcome to <strong><a href="https://satyamshowstoppers.in/" className="url">Satyam Metro Showstopper </a></strong> — a landmark residential address by Satyam Metro Group. Set across a sprawling 4-acre premium land parcel, this iconic 40-storey development offers exquisitely crafted 2, 3 & 4 BHK luxury residences, designed to deliver an elevated urban lifestyle. This prestigious community is complemented by world-class amenities and premium specifications, ensuring an unmatched living experience in Kharghar.</p> <br />

                  <p>Residents enjoy seamless access to every essential — from floor plans, pricing, RERA details, construction updates, reviews, and project highlights to comprehensive information on amenities, location advantages, and more.</p><br />

                  <h5>A Lifestyle Above the Ordinary</h5> <br />
                  <p>Satyam Metro Showstopper boasts 30+ modern lifestyle amenities, including a fully equipped gymnasium, lap pool & kids pool, pool loungers, reading lounge, Zumba studio, business centre, yoga & meditation zone, spa, senior citizen plaza, indoor games room, salon, and a dedicated toddlers' play area, creating a perfect blend of comfort, leisure, and luxury.</p><br />

                  <span id="summary">
                    <p className="collapse" id="collapseSummary">
                      Prime Address at Sector 20, Kharghar Strategically located in the heart of Kharghar, the project enjoys unrivalled connectivity and proximity to major hubs: Kharghar Railway Station – 5 mins drive | Belapur CBD Railway Station – 10 mins | Upcoming Kharghar Metro Station – 3 mins | Proposed Navi Mumbai International Airport – 20 mins Educational Institutions: Ryan International School – 5 mins | DAV International School – 7 mins | Apeejay School – 10 mins | ITM Business School – 5 mins | NMIMS Navi Mumbai Campus – 10 mins | NIFT Mumbai – 8 mins

                      Healthcare Facilities: Tata Memorial Hospital (Kharghar) – 5 mins | MGM Hospital & Research Center – 7 mins | Mitr Hospital – 6 mins | Motherhood Hospital – 10 mins

                      Shopping & Entertainment: Little World Mall – 5 mins | Glomax Mall – 7 mins | Central Park Kharghar – 3 mins | ISKCON Temple – 5 mins | Golf Course – 5 mins

                      Road Connectivity: Easy access to Mumbai–Pune Expressway | 10 mins to Sion–Panvel Highway | Close to Belapur & Taloja MIDC
                    </p>
                    <div className="diva">
                      <a className="collapsed" data-bs-toggle="collapse" href="#collapseSummary" aria-expanded="false" aria-controls="collapseSummary"></a>
                    </div>
                  </span>
                </div>
                <div className="col-lg-3">
                  <div className="mt-20 p40">
                    <img alt="Satyam Metro Showstopper" loading="lazy" title="Satyam Metro Showstopper" src={require('../assets/images/aboutimg.webp')} className="img-fluid aboutimg lazyloaded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;