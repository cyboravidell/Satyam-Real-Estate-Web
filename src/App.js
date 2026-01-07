import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showBrochureModal, setShowBrochureModal] = useState(false);

  const slides = [
    {
      image: require('./assets/images/s1.webp'),
      title: 'Luxury Living Redefined',
      subtitle: 'Experience premium lifestyle at Satyam Metro Showstopper'
    },
    {
      image: require('./assets/images/s2.webp'), 
      title: 'Modern Architecture',
      subtitle: 'Contemporary design meets timeless elegance'
    },
    {
      image: require('./assets/images/s3.webp'),
      title: 'Prime Location',
      subtitle: 'Strategically located in the heart of Kharghar'
    },
    {
      image: require('./assets/images/s4.webp'),
      title: 'World-Class Amenities',
      subtitle: 'Premium facilities for an elevated lifestyle'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-logo">
          <div className="logo-box">
            <div className="logo-codename">CODENAME</div>
            <div className="logo-showstopper">SHOWSTOPPER</div>
            <div className="logo-location">NAVI - MUMBAI</div>
          </div>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon">🏠</span> Home
          </a>
          <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon">ℹ️</span> About
          </a>
          <a href="#price" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon">₹</span> Price
          </a>
          <a href="#amenities" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon">🌲</span> Amenities
          </a>
          <a href="#floor" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon">🏢</span> Floor Plan
          </a>
          <a href="#location" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            <span className="nav-icon">📍</span> Location
          </a>
          
          {/* Mobile Brochure Button */}
          <button className="mobile-brochure-btn" onClick={() => {setShowBrochureModal(true); setIsMenuOpen(false);}}>
            <span className="download-icon">📥</span> BROCHURE
          </button>
        </div>
        
        <button 
          className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <div className="nav-actions">
          <button className="brochure-button desktop-only" onClick={() => setShowBrochureModal(true)}>
            <span className="download-icon">📥</span> BROCHURE
          </button>
        </div>
      </nav>

      {/* Main Content Layout */}
      <div className="main-layout">
        {/* Carousel Section - 70% */}
        <div className="carousel-section">
          <div className="carousel-container">
            <div className="carousel-wrapper">
              {slides.map((slide, index) => (
                <div 
                  key={index}
                  className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${slide.image})`
                  }}
                >
                  <div className="slide-content">
                    <div className="slide-overlay">
                      <div className="project-badge">
                        <span className="launching-text">Launching Soon</span>
                        <h1 className="project-title">SATYAM METRO SHOWSTOPPER</h1>
                        <div className="project-info">
                          <p>By Satyam Metro Group</p>
                          <p>At Sector 20, Kharghar</p>
                        </div>
                        
                        <div className="offer-highlight">
                          <div className="offer-item">◆ EOI Offer 7X Return</div>
                          <div className="offer-item">◆ EOI 2 BHK 2 Lakh</div>
                        </div>
                        
                        <div className="apartment-details">
                          <p>2, 3 & 4 BHK Luxuries Apartments</p>
                          <div className="price-tag">₹ On Request</div>
                        </div>
                        
                        <button className="cta-button" onClick={() => setShowBrochureModal(true)}>Download Brochure</button>
                      </div>
                    </div>
                    
                    {/* Center Branding */}
                    <div className="center-branding">
                      <div className="invite-text">BY INVITE ONLY</div>
                      
                      <div className="brand-showcase">
                        <div className="brand-logos">
                          <div className="satyam-brand">
                            <div className="brand-symbol">
                              <img src={require('./assets/images/showstopper-logo.webp')} alt="Satyam Logo" className="brand-logo-img" />
                            </div>
                            <div className="brand-details">
                              <div className="brand-name">SATYAM</div>
                              <div className="brand-sub">DEVELOPERS</div>
                              <div className="brand-tagline">creating experiences</div>
                              <div className="brand-group">R. Gulati Group</div>
                            </div>
                          </div>
                          
                          <div className="divider">|</div>
                          
                          <div className="metro-brand">
                            <div className="metro-symbol">🏢</div>
                            <div className="metro-details">
                              <div className="metro-name">METRO</div>
                              <div className="metro-sub">GROUP</div>
                              <div className="metro-tagline">built different</div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="presents">PRESENTS</div>
                        
                        <div className="main-title-frame">
                          <div className="frame-codename">CODENAME</div>
                          <div className="frame-showstopper">SHOWSTOPPER</div>
                          <div className="frame-location">NAVI - MUMBAI</div>
                        </div>
                        
                        <div className="coming-soon">COMING SOON TO KHARGHAR</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Carousel Controls */}
            <button className="carousel-btn prev-btn" onClick={prevSlide}>
              <span>‹</span>
            </button>
            <button className="carousel-btn next-btn" onClick={nextSlide}>
              <span>›</span>
            </button>
            
            {/* Carousel Indicators */}
            <div className="carousel-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Form Section - 30% */}
        <div className="form-section">
          <div className="form-container">
            <div className="contact-header">
              <div className="phone-display">+91 90821 64514</div>
              <button className="callback-btn">Request Call Back</button>
            </div>
            
            <div className="registration-area">
              <h3 className="form-title">Pre-Register here for Best Offers</h3>
              
              <form className="contact-form">
                <div className="input-group">
                  <input 
                    type="text" 
                    placeholder="Name" 
                    className="form-field"
                    required 
                  />
                </div>
                
                <div className="input-group">
                  <input 
                    type="email" 
                    placeholder="Email" 
                    className="form-field"
                    required 
                  />
                </div>
                
                <div className="input-group">
                  <input 
                    type="tel" 
                    placeholder="Mobile" 
                    className="form-field"
                    required 
                  />
                </div>
                
                <button type="submit" className="submit-form-btn">
                  Submit
                </button>
              </form>
              
              <div className="form-benefits">
                <div className="benefit-item">
                  <span className="benefit-icon">✓</span>
                  <span>Exclusive Pre-Launch Offers</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">✓</span>
                  <span>Priority Site Visit Booking</span>
                </div>
                <div className="benefit-item">
                  <span className="benefit-icon">✓</span>
                  <span>Instant Brochure Download</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Satyam Metro Showstopper</h2>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>Welcome to <strong>Satyam Metro Showstopper</strong> — a landmark residential address by Satyam Metro Group. Set across a sprawling 4-acre premium land parcel, this iconic 40-storey development offers exquisitely crafted 2, 3 & 4 BHK luxury residences, designed to deliver an elevated urban lifestyle.</p>
              
              <p>Residents enjoy seamless access to every essential — from floor plans, pricing, RERA details, construction updates, reviews, and project highlights to comprehensive information on amenities, location advantages, and more.</p>
              
              <h5>A Lifestyle Above the Ordinary</h5>
              <p>Satyam Metro Showstopper boasts 30+ modern lifestyle amenities, including a fully equipped gymnasium, lap pool & kids pool, pool loungers, reading lounge, Zumba studio, business centre, yoga & meditation zone, spa, senior citizen plaza, indoor games room, salon, and a dedicated toddlers' play area.</p>
            </div>
            <div className="about-image">
              <img src={require('./assets/images/aboutimg.webp')} alt="Satyam Metro Showstopper" className="about-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Price Section */}
      <section id="price" className="price-section">
        <div className="container">
          <div className="section-header">
            <h3 className="section-title">Satyam Metro Showstopper Price & Plan</h3>
          </div>
          <div className="price-content">
            <div className="price-table">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Carpet Area</th>
                    <th>Price</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="price-type">2 BHK</td>
                    <td className="price-carpet">900 to 1000 Sq.ft</td>
                    <td className="price-amt">₹ On Request</td>
                    <td>
                      <button className="price-btn" onClick={() => setShowPricingModal(true)}>Price Breakup</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="price-type">3 BHK</td>
                    <td className="price-carpet">1400 to 1550 Sq.ft</td>
                    <td className="price-amt">₹ On Request</td>
                    <td>
                      <button className="price-btn" onClick={() => setShowPricingModal(true)}>Price Breakup</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="price-type">4 BHK</td>
                    <td className="price-carpet">2300 to 2500 Sq.ft</td>
                    <td className="price-amt">₹ On Request</td>
                    <td>
                      <button className="price-btn" onClick={() => setShowPricingModal(true)}>Price Breakup</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="price-image">
              <img src={require('./assets/images/costing.webp')} alt="Cost Sheet" className="costing-img" />
              <button className="costing-btn" onClick={() => setShowPricingModal(true)}>Complete Costing Details</button>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="amenities-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Satyam Metro Showstopper Amenities</h2>
          </div>
          <div className="amenities-grid">
            <div className="amenity-item">
              <img src={require('./assets/images/indoorgames.webp')} alt="Indoor Games" />
              <p>Indoor Games</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/outgym.webp')} alt="Outdoor Gym" />
              <p>Outdoor Gym</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/swimmingpool.webp')} alt="Swimming Pool" />
              <p>Swimming Pool</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/clubhouse.webp')} alt="Club House" />
              <p>Club House</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/joggingtrack.webp')} alt="Jogging Track" />
              <p>Jogging Track</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/seniorcitizencorner.webp')} alt="Senior Citizen Corner" />
              <p>Senior Citizen Corner</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/kidsplayarea.webp')} alt="Kids Play Area" />
              <p>Kids Play Area</p>
            </div>
            <div className="amenity-item">
              <img src={require('./assets/images/spa.webp')} alt="Spa" />
              <p>Spa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Satyam Show Stopper Gallery</h2>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src={require('./assets/images/s1_1.webp')} alt="Gallery Image 1" />
            </div>
            <div className="gallery-item">
              <img src={require('./assets/images/s2_1.webp')} alt="Gallery Image 2" />
            </div>
            <div className="gallery-item">
              <img src={require('./assets/images/s3.webp')} alt="Gallery Image 3" />
            </div>
            <div className="gallery-item">
              <img src={require('./assets/images/s4.webp')} alt="Gallery Image 4" />
            </div>
          </div>
        </div>
      </section>

      {/* Floor Plans Section */}
      <section id="floor" className="floorplan-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Satyam Metro Showstopper Floor Plans</h2>
          </div>
          <div className="floorplan-content">
            <div className="floorplan-item">
              <img src={require('./assets/images/layout.webp')} alt="Layout Plan" />
              <button className="floorplan-btn">View Layout Plan</button>
            </div>
            <div className="floorplan-item">
              <img src={require('./assets/images/2bhk.webp')} alt="2 BHK Plan" />
              <button className="floorplan-btn">View Floor Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="location-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Location Details</h2>
            <p>Strategically located in Sector 20, Kharghar — where every destination is within effortless reach via rail, metro, expressway, and airport routes.</p>
          </div>
          <div className="location-content">
            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7542.623461341808!2d73.07299!3d19.050027!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c21ba0867669%3A0xf387f2b26e73eb8!2sSector%2020%2C%20Kharghar%2C%20Navi%20Mumbai%2C%20Maharashtra%20410210!5e0!3m2!1sen!2sin!4v1761633051745!5m2!1sen!2sin"
                height="400"
                style={{border: 0, width: '100%'}}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
            <div className="connectivity-grid">
              <div className="connectivity-item">
                <h4>Connectivity</h4>
                <ul>
                  <li>Kharghar Railway Station – 5 mins</li>
                  <li>Belapur CBD Railway Station – 10 mins</li>
                  <li>Upcoming Kharghar Metro Station – 3 mins</li>
                  <li>Proposed Navi Mumbai International Airport – 20 mins</li>
                </ul>
              </div>
              <div className="connectivity-item">
                <h4>Top Education Institutes</h4>
                <ul>
                  <li>Ryan International School – 5 mins</li>
                  <li>DAV International School – 7 mins</li>
                  <li>Apeejay School – 10 mins</li>
                  <li>ITM Business School – 5 mins</li>
                  <li>NMIMS Navi Mumbai – 10 mins</li>
                  <li>NIFT Mumbai – 8 mins</li>
                </ul>
              </div>
              <div className="connectivity-item">
                <h4>Healthcare Access</h4>
                <ul>
                  <li>Tata Memorial Hospital (Kharghar) – 5 mins</li>
                  <li>MGM Hospital – 7 mins</li>
                  <li>Mitr Hospital – 6 mins</li>
                  <li>Motherhood Hospital – 10 mins</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NRI Services Section */}
      <section className="nri-section">
        <div className="container">
          <div className="section-header">
            <h3 className="section-title">NRI Services</h3>
          </div>
          <div className="nri-content">
            <p>We provide better, excellent, and different service from what is usual especially to NRI's. As we have huge team exclusively for NRI clients, We understand your demand and desire deeply and provides you with profound facilities as per your need and preferences.</p>
          </div>
        </div>
      </section>

      {/* RERA Section */}
      <section className="rera-section">
        <div className="container">
          <div className="section-header">
            <h4 className="section-title">RERA Number</h4>
          </div>
          <div className="rera-content">
            <p>This project is RERA registered - <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer">maharera.maharashtra.gov.in</a></p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <p><strong>Disclaimer:</strong> The content is for information purposes only and does not constitute an offer to avail of any service. Prices mentioned are subject to change without notice and properties mentioned are subject to availability. Images for representation purpose only.</p>
            <a href="#privacy">Privacy Policy | Terms & Conditions</a>
          </div>
        </div>
      </footer>

      {/* Pricing Modal */}
      {showPricingModal && (
        <div className="modal-overlay" onClick={() => setShowPricingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h5>Get Offer Price</h5>
              <button className="modal-close" onClick={() => setShowPricingModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Name *" className="modal-input" required />
                </div>
                <div className="form-group">
                  <input type="tel" placeholder="Mobile *" className="modal-input" required />
                </div>
                <button type="submit" className="modal-submit-btn">Submit</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Brochure Modal */}
      {showBrochureModal && (
        <div className="modal-overlay" onClick={() => setShowBrochureModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h5>Express Your Interest</h5>
              <button className="modal-close" onClick={() => setShowBrochureModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="modal-logo">
                <img src={require('./assets/images/showstopper-logo.webp')} alt="Logo" width="180" height="52" />
              </div>
              <p className="modal-subtitle">Please Enter Your Details To Learn More About This Project</p>
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <input type="text" placeholder="Name" className="modal-input" required />
                  </div>
                  <div className="form-group">
                    <input type="tel" placeholder="Mobile" className="modal-input" required />
                  </div>
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Email" className="modal-input" />
                </div>
                <button type="submit" className="modal-submit-btn">Submit</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Float */}
      <div className="whatsapp-float">
        <a href="https://wa.me/919082164514" target="_blank" rel="noopener noreferrer">
          <img src={require('./assets/images/whatsapp44.svg')} alt="WhatsApp" className="whatsapp-svg" />
        </a>
      </div>
    </div>
  );
}

export default App;