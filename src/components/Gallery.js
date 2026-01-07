import React, { useEffect } from 'react';

const Gallery = () => {
  useEffect(() => {
    // Initialize Fancybox
    const initializeFancybox = () => {
      if (window.$ && window.$.fancybox) {
        window.$('[data-fancybox="gallery"]').fancybox({
          buttons: [
            "slideShow",
            "thumbs",
            "zoom",
            "fullScreen",
            "share",
            "close"
          ],
          loop: false,
          protect: true
        });
      }
    };

    const timer = setTimeout(initializeFancybox, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="#" className="about-area1 pt-80">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div className="section-title text-center">
              <h2 className="title-secondary">Satyam Show Stopper Gallery </h2>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="col-md-3 col-6">
            <a data-fancybox="gallery" className="gallery-thumb lazyloaded" href={require('../assets/images/s1_1.webp')}>
              <img src={require('../assets/images/s1_1.webp')} loading="lazy" className="lazyloaded" alt="Satyam Show Stopper" />
            </a>
          </div>
          <div className="col-md-3 col-6">
            <a data-fancybox="gallery" className="gallery-thumb lazyloaded" href={require('../assets/images/s2_1.webp')}>
              <img src={require('../assets/images/s2_1.webp')} loading="lazy" className="lazyloaded" alt="Satyam Metro Showstopper Kharghar" />
            </a>
          </div>
          <div className="col-md-3 col-6">
            <a data-fancybox="gallery" className="gallery-thumb lazyloaded" href={require('../assets/images/s3.webp')}>
              <img src={require('../assets/images/s3.webp')} loading="lazy" className="lazyloaded" alt="Satyam Show Stopper Kharghar" />
            </a>
          </div>
          <div className="col-md-3 col-6">
            <a data-fancybox="gallery" className="gallery-thumb lazyloaded" href={require('../assets/images/s4.webp')}>
              <img src={require('../assets/images/s4.webp')} loading="lazy" className="lazyloaded" alt="Satyam Metro Showstopper" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;