import "../../styles/WhyChooseUs.css";

import {
  FaShieldAlt,
  FaDollarSign,
  FaClock,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Verified & Trained Professionals",
    desc: "All service providers are background-checked and certified.",
  },
  {
    icon: <FaDollarSign />,
    title: "Transparent Pricing",
    desc: "No hidden costs. Know exactly what you'll pay upfront.",
  },
  {
    icon: <FaClock />,
    title: "24/7 Availability",
    desc: "Book services anytime, even for emergency repairs.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Customer Support",
    desc: "Our support team is always ready to help you.",
  },
   {
    icon: <FaHeadset />,
    title: "Safe and Hygienic Tools and Equipment",
    desc: "Our support team is always ready to help you.",
  },

];

function WhyChooseUs() {
  return (
    <section className="why-section">

      <div className="container">

        <h2 className="why-title">
          Why Choose Housecaller
        </h2>

        <p className="why-subtitle">
          We value transparency. Service pricing is shared upfront so you know
          exactly what to expect, with no hidden or last-minute charges.
        </p>

        <div className="why-list">

          {features.map((item, index) => (

            <div className="why-card" key={index}>

              <div className="why-icon">
                {item.icon}
              </div>

              <div>

                <h4>{item.title}</h4>

                <p>{item.desc}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;