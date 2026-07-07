import "../../styles/Contact.css";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaTag,
  FaRegCommentDots,
} from "react-icons/fa";

function ContactForm() {
  return (
    <section className="contact-form-section">

      <div className="contact-form-container">

        {/* Left Content */}

        <div className="contact-left">

          <span className="contact-subtitle">
            Get In Touch
          </span>

          <h2>
            We'd Love To Hear From You
          </h2>

          <p>
            Whether you have questions about our services,
            partnerships, pricing, or support, simply fill out
            the form and our team will contact you shortly.
          </p>

          <div className="contact-features">

            <div className="feature-item">
              ✅ Fast Response
            </div>

            <div className="feature-item">
              ✅ 24/7 Customer Support
            </div>

            <div className="feature-item">
              ✅ Professional Assistance
            </div>

            <div className="feature-item">
              ✅ Trusted HouseCallers Team
            </div>

          </div>

        </div>

        {/* Right Form */}

        <div className="contact-form-card">

          <h3>Send Us a Message</h3>

          <form>

            <div className="form-row">

              <div className="input-box">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  placeholder="Your Name"
                />
              </div>

              <div className="input-box">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  placeholder="Email Address"
                />
              </div>

            </div>

            <div className="form-row">

              <div className="input-box">
                <FaPhoneAlt className="input-icon" />
                <input
                  type="text"
                  placeholder="Phone Number"
                />
              </div>

              <div className="input-box">
                <FaTag className="input-icon" />
                <input
                  type="text"
                  placeholder="Subject"
                />
              </div>

            </div>

            <div className="input-box textarea-box">
              <FaRegCommentDots className="input-icon" />

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>

            </div>

            <button className="contact-btn">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default ContactForm;