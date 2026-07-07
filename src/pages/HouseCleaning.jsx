import "../styles/HouseCleaning.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HeroBanner from "../assets/house-cleaning-services.jpeg";
import AboutImage from "../assets/about-us-image.webp";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
function HouseCleaning() {
const [activeFAQ, setActiveFAQ] = useState(null);
const navigate = useNavigate();

const toggleFAQ = (index) => {
  setActiveFAQ(activeFAQ === index ? null : index);
};
  return (
    <>
       <Navbar />
      {/* =====================================================
                        HERO SECTION
      ====================================================== */}

      <section
        className="service-hero"
        style={{
          backgroundImage: `url(${AboutImage})`,
        }}
      >
        <div className="service-overlay"></div>

        <div className="service-hero-content">

          <span className="hero-tag">
            Professional Home Services
          </span>

          <h1>
            House Cleaning
            <br />
            Services
          </h1>

          <p>
            Experience a cleaner, healthier, and happier home with
            Housecallers' trusted house cleaning professionals.
            We deliver reliable cleaning solutions designed for
            modern homes.
          </p>

          <div className="hero-buttons">

           <button className="primary-btn"
             onClick={() =>
                window.open(
                "https://play.google.com/store/apps/details?id=com.housecaller.customer","_blank" )}>
                Book Now
            </button>

            <button className="secondary-btn" onClick={() => navigate("/contact")}>
                Contact Us
            </button>

          </div>

          <div className="breadcrumb">

            <Link to="/">Home</Link>

            <span>/</span>

            <p>House Cleaning</p>

          </div>

        </div>

      </section>

      {/* =====================================================
                    ABOUT SERVICE
      ====================================================== */}

      <section className="service-about">

        <div className="container">

          <div className="about-grid">

            {/* LEFT */}

            <div className="about-image">

              <img
                src={HeroBanner}
                alt="House Cleaning"
              />

            </div>

            {/* RIGHT */}

            <div className="about-content">

              <span>
                About Our Cleaning Service
              </span>

              <h2>
                Professional House Cleaning
                For Every Home
              </h2>

              <p>

                Housecallers provides premium residential
                cleaning services that make your home fresh,
                hygienic, and comfortable. Our experienced
                professionals are trained to deliver exceptional
                cleaning using modern equipment and safe products.

              </p>

              <p>

                Whether you require regular cleaning,
                deep cleaning, kitchen sanitization,
                bathroom cleaning, move-in/move-out
                cleaning, or apartment maintenance,
                our team ensures every corner of your
                home receives the care it deserves.

              </p>

              <div className="about-features">

                <div className="feature-item">
                  ✔ Verified Professionals
                </div>

                <div className="feature-item">
                  ✔ Eco-Friendly Products
                </div>

                <div className="feature-item">
                  ✔ Same-Day Booking
                </div>

                <div className="feature-item">
                  ✔ Affordable Pricing
                </div>

                <div className="feature-item">
                  ✔ Advanced Equipment
                </div>

                <div className="feature-item">
                  ✔ Satisfaction Guaranteed
                </div>

              </div>

              <button className="book-btn">
                Book Cleaning Service
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
                      WHY CHOOSE US
      ====================================================== */}

      <section className="why-choose">

        <div className="container">

          <div className="section-header">

            <span>
              Why Choose Housecallers
            </span>

            <h2>
              Trusted Cleaning Experts
              For Every Household
            </h2>

            <p>
              We combine skilled professionals,
              modern cleaning technology, and
              customer-first service to provide
              a hassle-free experience from
              booking to completion.
            </p>

          </div>

          <div className="why-grid">

            <div className="why-card">

              <div className="icon">
                🧹
              </div>

              <h3>
                Professional Cleaning
              </h3>

              <p>
                Highly trained experts
                delivering spotless cleaning
                with attention to detail.
              </p>

            </div>

            <div className="why-card">

              <div className="icon">
                🛡️
              </div>

              <h3>
                Trusted Professionals
              </h3>

              <p>
                Every service provider is
                background verified for
                your complete safety.
              </p>

            </div>

            <div className="why-card">

              <div className="icon">
                🌿
              </div>

              <h3>
                Eco-Friendly Cleaning
              </h3>

              <p>
                Safe cleaning products that
                protect your family, children,
                and pets.
              </p>

            </div>

            <div className="why-card">

              <div className="icon">
                ⏰
              </div>

              <h3>
                On-Time Service
              </h3>

              <p>
                We respect your time and
                ensure timely arrival and
                efficient service delivery.
              </p>

            </div>

          </div>

        </div>

      </section>
           

      {/* =====================================================
                      SERVICES INCLUDED
      ====================================================== */}

      <section className="included-services">

        <div className="container">

          <div className="section-header">

            <span>Cleaning Services</span>

            <h2>What's Included</h2>

            <p>
              We provide complete residential cleaning solutions
              for every corner of your home.
            </p>

          </div>

          <div className="services-grid">

            <div className="service-box">
              <div className="service-icon">🪟</div>
              <h3>Sofa Carpet and Mattress Cleaning</h3>
              <p>Dust-free and sanitized upholstery.</p>
            </div>

            <div className="service-box">
              <div className="service-icon">🪞</div>
              <h3>Windows, Fans & Furniture Dusting</h3>
              <p>Every surface spotless.</p>
            </div>

            <div className="service-box">
              <div className="service-icon">🚽</div>
              <h3>Bathroom Cleaning & Disinfection</h3>
              <p>Keep your bathrooms hygienic and fresh.</p>
            </div>

            <div className="service-box">
              <div className="service-icon">🍳</div>
              <h3>Kitchen Degreasing & Sanitization</h3>
              <p>Remove grease, grime, and bacteria.</p>
            </div>


            <div className="service-box">
              <div className="service-icon">🧴</div>
              <h3>Floor Polishing and  Sanitization</h3>
              <p>Effective germ and bacteria removal.</p>
            </div>

            <div className="service-box">
              <div className="service-icon">🏠</div>
              <h3>Full Home Cleaning</h3>
              <p>Comprehensive cleaning for every room.</p>
            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
                      BENEFITS
      ====================================================== */}

      <section className="benefits-section">

        <div className="container">

          <div className="benefits-content">

            <div className="benefits-left">

              <span>Benefits</span>

              <h2>Why Professional Cleaning Matters</h2>

              <p>
                A professionally cleaned home not only looks beautiful
                but also improves indoor air quality, reduces allergens,
                and creates a healthier living environment.
              </p>

              <ul>

                <li>✔ Healthier indoor environment</li>

                <li>✔ Saves your valuable time</li>

                <li>✔ Extends furniture lifespan</li>

                <li>✔ Removes harmful bacteria & germs</li>

                <li>✔ Creates a stress-free atmosphere</li>

                <li>✔ Improves overall home hygiene</li>

              </ul>

            </div>

            <div className="benefits-right">

              <div className="benefit-highlight">

                <h3>
                  Professional Quality
                </h3>

                <p>
                  Our experienced professionals use advanced
                  equipment and proven cleaning techniques
                  for outstanding results every time.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>
            {/* =====================================================
                        TESTIMONIALS
      ====================================================== */}

      <section className="testimonial-section">

        <div className="container">

          <div className="section-header">

            <span>Testimonials</span>

            <h2>What Our Customers Say</h2>

            <p>
              Thousands of homeowners trust Housecallers for reliable,
              professional, and high-quality cleaning services.
            </p>

          </div>

          <div className="testimonial-grid">

            <div className="testimonial-card">

              <div className="stars">★★★★★</div>

              <p>
                "Excellent cleaning service. The team arrived on time,
                cleaned every corner perfectly, and left my home spotless."
              </p>

              <h4>Rahul Sharma</h4>

              <span>Homeowner</span>

            </div>

            <div className="testimonial-card">

              <div className="stars">★★★★★</div>

              <p>
                "Very professional staff and affordable pricing.
                I highly recommend Housecallers to anyone."
              </p>

              <h4>Priya Verma</h4>

              <span>Customer</span>

            </div>

            <div className="testimonial-card">

              <div className="stars">★★★★★</div>

              <p>
                "Booking was easy, service was excellent, and my
                apartment looks brand new again."
              </p>

              <h4>Aman Gupta</h4>

              <span>Customer</span>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
                            FAQ
      ====================================================== */}

      <section className="faq-section">

        <div className="container">

          <div className="section-header">

            <span>FAQs</span>

            <h2>Frequently Asked Questions</h2>

          </div>

          <div className="faq-container">

            {[
              {
                q: "How long does house cleaning take?",
                a: "Most cleaning services take between 2 to 5 hours depending on the size and condition of your home."
              },
              {
                q: "Do I need to provide cleaning supplies?",
                a: "No. Our professionals bring all the necessary equipment and eco-friendly cleaning products."
              },
              {
                q: "Are your professionals verified?",
                a: "Yes. Every cleaning expert is background verified and professionally trained."
              },
              {
                q: "Can I book same-day cleaning?",
                a: "Yes, same-day bookings are available depending on your location and professional availability."
              }
            ].map((faq, index) => (

              <div className="faq-item" key={index}>

                <button
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  {faq.q}

                  <span>
                    {activeFAQ === index ? "−" : "+"}
                  </span>

                </button>

                {activeFAQ === index && (

                  <div className="faq-answer">

                    <p>{faq.a}</p>

                  </div>

                )}

              </div>

            ))}

          </div>

        </div>

      </section>

     
      <Footer />

    </>
  );
}

export default HouseCleaning;