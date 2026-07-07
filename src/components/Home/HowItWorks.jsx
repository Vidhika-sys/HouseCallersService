import "../../styles/HowItWorks.css";

import {
  FaCalendarAlt,
  FaUserCheck,
  FaCreditCard,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaCalendarAlt />,
    title: "Book Your Services",
    description:
      "Choose the home service you need and enter your city or location.",
  },
  {
    icon: <FaUserCheck />,
    title: "Schedule a Visit",
    description:
      "Pick a suitable date and time based on your availability.",
  },
  {
    icon: <FaCreditCard />,
    title: "Service at Your Doorstep",
    description:
      "A verified professional arrives as scheduled and completes the work efficiently.",
  },
  {
    icon: <FaCreditCard />,
    title: "Secure Payment & Feedback",
    description:
      "Pay securely and rate your experience for better service.",
  },
];

function HowItWorks() {
  return (
    <section className="works-section">

      <div className="container">

        <h2 className="works-title">
          How Housecaller Works
        </h2>

        <p className="works-subtitle">
          Our booking process is designed to be quick, clear and convenient.
          <br />
          Serving homes and businesses across your city and nearby areas.
        </p>

        <div className="works-grid">

          {steps.map((step, index) => (

            <div className="work-card" key={index}>

              <div className="work-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;