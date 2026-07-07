import "../../styles/Contact.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaBuilding,
} from "react-icons/fa";

function ContactInfo() {
  return (
    <section className="contact-info-section">

      <div className="contact-info-container">

        {/* Registered Office */}

        <div className="contact-card">

          <div className="contact-icon">
            <FaMapMarkerAlt />
          </div>

          <h3>Registered Office</h3>

          <p>
            27th Main 13th Cross,
            <br />
            66, 1st Floor,
            <br />
            Sector 1 HSR Layout,
            <br />
            Bangalore - 560102
          </p>

        </div>

        {/* Call Us */}

        <div className="contact-card">

          <div className="contact-icon">
            <FaPhoneAlt />
          </div>

          <h3>Call Us</h3>

          <p>+91-7505199700</p>

          <p>+91-9876543210</p>

        </div>

        {/* Email */}

        <div className="contact-card">

          <div className="contact-icon">
            <FaEnvelope />
          </div>

          <h3>Mail</h3>

          <p>info@housecallers.com</p>

          <p>support@housecallers.com</p>

        </div>

        {/* Corporate Office */}

        <div className="contact-card">

          <div className="contact-icon">
            <FaBuilding />
          </div>

          <h3>Corporate Office</h3>

          <p>
            52/3, 1st Floor,
            <br />
            Muthappa Reddy Building,
            <br />
            1st Cross, 1st Main Road,
            <br />
            Bengaluru North,
            <br />
            Karnataka - 560016
          </p>

        </div>

      </div>
    </section>
  );
}

export default ContactInfo;