import "../../styles/CTASection.css";
import { useNavigate } from "react-router-dom";

function CTASection() {
const navigate = useNavigate();
  return (
    <section className="cta-section">
      <div className="cta-container">

        <span className="cta-tag">
          🚀 Join HouseCallers
        </span>

        <h2>
          Ready to Join Our <span>Professional Network?</span>
        </h2>

        <p>
          Start receiving verified leads today.
        </p>

        <div className="cta-buttons">
           <button className="primary-btn" onClick={() => navigate("/partner-registration")}>
               Register Now
            </button>

          <button className="secondary-btn">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}

export default CTASection;