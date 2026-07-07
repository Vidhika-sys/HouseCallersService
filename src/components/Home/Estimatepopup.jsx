import { useEffect, useState } from "react";
import "../../styles/EstimatePopup.css";

function EstimatePopup() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-container">

        <button
          className="close-btn"
          onClick={() => setShow(false)}
        >
          &times;
        </button>

        <h2>Request an Estimate</h2>

        <form className="estimate-form">

          <input
            type="text"
            placeholder="Name"
            required
          />

          <input
            type="tel"
            placeholder="Contact Phone No."
            required
          />

          <select required>
            <option value="">Select Your Service</option>
            <option>House Cleaning</option>
            <option>Deep Cleaning</option>
            <option>Electrical</option>
            <option>Plumbing</option>
            <option>AC Repair</option>
          </select>

          <button type="submit" className="submit-btn">
            Submit Now →
          </button>

        </form>

      </div>
    </div>
  );
}

export default EstimatePopup;