import "../../styles/Footer.css";
import Logo from "../../assets/Logo.png";
import { Link } from "react-router-dom";
import GooglePlay from "../../assets/app-1.webp";
import AppStore from "../../assets/app-2.webp";
import PartnerGoogle from "../../assets/app-3.webp";
import PartnerApple from "../../assets/app-4.webp";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaChevronRight,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left Section */}

        <div className="footer-col">

          <img src={Logo} alt="Housecaller" className="footer-logo" />

          <p className="footer-text">
          Your trusted partner for reliable home services—from repairs and
          maintenance to professional cleaning, HouseCaller delivers trusted,
          convenient, and high-quality solutions right at your doorstep.
          </p>

          <div className="company-info">
          <p>
            <strong>Registered Office:</strong><br />
                    27th Main, 13th Cross, 66, 1st Floor,<br />
                    Sector 1, HSR Layout,<br />
                    Bangalore – 560102
          </p>

          <p>
            <strong>Call Us:</strong><br />
            <a href="tel:+919036054109">+91 90360 54109</a>
          </p>
        </div>

          <div className="social-icons">

            <a href="#"><FaFacebookF /></a>

            <a href="#"><FaInstagram /></a>

            <a href="#"><FaYoutube /></a>

          </div>

        </div>

        {/* Services */}

        <div className="footer-col">

          <h3>Services</h3>

          <ul>

            <li><FaChevronRight /> Plumbing Services</li>

            <li><FaChevronRight /> Electrician Services</li>

            <li><FaChevronRight /> 
            <Link to="/house-cleaning" className="footer-link">
              House Cleaning
            </Link>
            </li>

            <li><FaChevronRight /> AC Repair</li>

            <li><FaChevronRight /> Deep Cleaning</li>

          </ul>

        </div>

        {/* Legal */}

        <div className="footer-col">

          <h3>Legal</h3>

          <ul>

            <li><FaChevronRight /> 
            <Link to="/Contact" className="footer-link">
              Contact Us
            </Link>
            </li>

            <li><FaChevronRight />
             <Link to="/investors" className="footer-link">
               Investors
             </Link>
            </li>

            <li>
              <FaChevronRight /> 
              <Link to="/privacy-policy" className="footer-link">
                Privacy Policy
              </Link>
            </li>

            <li><FaChevronRight /> 
            <Link to="/terms-and-conditions" className="footer-link">
              Terms & Conditions
            </Link>
            </li>

          </ul>

        </div>

        {/* Apps */}

        <div className="footer-col">

          <h3>Download Apps</h3>

          <div className="app-grid">

            <img src={GooglePlay} alt="Google Play" />
            <img src={AppStore} alt="App Store" />
            <img src={PartnerGoogle} alt="Partner Google" />
            <img src={PartnerApple} alt="Partner Apple" />

          </div>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>©2025 Housecallers. All Rights Reserved.</p>

        <div>

          <a href="#">Terms & Conditions</a>

          <a href="#">Privacy Policy</a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;