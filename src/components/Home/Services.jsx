import "../../styles/Services.css";
import { Link } from "react-router-dom";

import Cleaning from "../../assets/home cleaning services.webp";
import DeepCleaning from "../../assets/deep cleaning services.webp";
import Electrician from "../../assets/electrical services.webp";
import Plumbing from "../../assets/plumbing services.webp";
import ACRepair from "../../assets/ac repaire services.webp";

const services = [
  {
    title: "House Cleaning",
    image: Cleaning,
  },
  {
    title: "Deep Cleaning",
    image: DeepCleaning,
  },
  {
    title: "Electrical Services",
    image: Electrician,
  },
  {
    title: "Plumbing Services",
    image: Plumbing,
  },
  {
    title: "AC Repair Services",
    image: ACRepair,
  },
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="container">

        <h2 className="services-title">
          Our Professional Home Services
        </h2>

        <p className="services-subtitle">
          Choose from our trusted professionals for all your home needs.
        </p>

        <div className="services-grid">
          {services.map((service, index) => {

            const card = (
              <div className="service-card">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-image"
                />

                <div className="service-body">
                  <h3>{service.title}</h3>
                </div>
              </div>
            );

            return (
              <div key={index}>
                {service.title === "House Cleaning" ? (
                  <Link to="/house-cleaning"
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                    }}>
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </div>
            );

          })}
        </div>

      </div>
    </section>
  );
}

export default Services;