import "../../styles/Partner-form.css";
import { FaEnvelopeOpenText } from "react-icons/fa";

function PartnerForm() {
  return (
    <section className="partner-form-section">

      <div className="partner-form-container">

        <div className="partner-form-header">

          <div className="partner-form-icon">
            <FaEnvelopeOpenText />
          </div>

          <h2>Ready to Partner?</h2>

          <p>
            Fill out the registration form today and join the House Callers Partner Network.
          </p>

        </div>

        <div className="partner-card">

          <form>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label>Business / Service</label>

              <select>
                <option>Select Category</option>
                <option>Electrician</option>
                <option>Plumber</option>
                <option>Carpenter</option>
                <option>Painter</option>
                <option>AC Technician</option>
                <option>Cleaning</option>
              </select>
            </div>

            <button className="submit-btn">
              Submit Registration
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default PartnerForm;