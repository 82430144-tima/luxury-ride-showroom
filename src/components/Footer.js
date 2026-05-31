import React from 'react';
import {Link} from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-4">
            <h5 className="footer-brand">🏎 LuxuryRide</h5>
            <p className="footer-desc">
              Your ultimate destination for luxury and exotic cars.
              Experience the finest automotive collection in the world.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="footer-title">Quick Links</h6>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/compare">Compare</Link></li>
              <li><Link to="/mygarage">My Garage</Link></li>
            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h6 className="footer-title">Contact Us</h6>
            <p className="footer-contact">📍 Beirut, Lebanon</p>
            <p className="footer-contact">📞 +961 1 234 567</p>
            <p className="footer-contact">✉️ info@luxuryride.com</p>
          </div>

        </div>

        <hr className="footer-divider" />
        <p className="footer-copy text-center">
          © 2024 LuxuryRide Showroom. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;