import "../../styles/Partner.css";
import PartnerImg from "../../assets/Partner-1.png";

import { FaBriefcase, FaChartLine, FaWallet, FaAward } from "react-icons/fa";

function Partner() {
  return (
    <section className="partner-section">

      <div className="partner-container">

        <div className="partner-image">
          <img src={PartnerImg} alt="Partner" />
        </div>

        <div className="partner-content">

          <span className="partner-subtitle">Partner With Us</span>

          <h2>
            Become a Professional <br /> Partner
          </h2>

          <p>
            Join House Callers and grow your business with steady customer leads.
          </p>

          <div className="partner-features">

            <div className="feature">
              <FaBriefcase />
              <div>
                <h4>Steady Work</h4>
                <p>Regular customer leads</p>
              </div>
            </div>

            <div className="feature">
              <FaChartLine />
              <div>
                <h4>Grow Business</h4>
                <p>Expand your income</p>
              </div>
            </div>

            <div className="feature">
              <FaWallet />
              <div>
                <h4>Payments</h4>
                <p>Secure transactions</p>
              </div>
            </div>

            <div className="feature">
              <FaAward />
              <div>
                <h4>Support</h4>
                <p>Training & guidance</p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Partner;