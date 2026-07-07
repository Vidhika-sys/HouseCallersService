import React from "react";
import "../styles/TermsConditions.css";

import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";

import banner from "../assets/about-us-image.webp";

const TermsConditions = () => {
  return (
    <>
      <Navbar />

      <div className="terms-page">

        {/* Hero Section */}

        <section
          className="terms-hero"
          style={{ backgroundImage: `url(${banner})` }}
        >
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1>Terms & Conditions</h1>

            <div className="breadcrumb">
              <span>Home</span>
              <span>/</span>
              <span>Terms & Conditions</span>
            </div>
          </div>
        </section>

        {/* Content */}

        <section className="terms-container">

          <div className="policy-card">

            <h2>1. Introduction</h2>

            <p>
              By booking or using HouseCaller home services, you agree to these
              Terms & Conditions. Please read them carefully before using our
              platform.
            </p>

            <h2>2. Services</h2>

            <ul>
              <li>
                We provide home repair, cleaning, maintenance, and related
                services.
              </li>

              <li>
                Service availability depends on your location and technician
                availability.
              </li>

              <li>
                We reserve the right to refuse or cancel any booking if
                necessary.
              </li>
            </ul>

            <h2>3. Booking & Payment</h2>

            <ul>
              <li>Bookings must contain accurate customer information.</li>

              <li>
                Payments should be completed using the available payment
                methods.
              </li>

              <li>
                Additional charges may apply for extra work requested during the
                service.
              </li>
            </ul>

            <h2>4. Cancellation Policy</h2>

            <p>
              Customers may cancel or reschedule appointments before the
              scheduled service time. Cancellation fees may apply depending on
              the timing.
            </p>

            <h2>5. Customer Responsibilities</h2>

            <ul>
              <li>Provide safe access to the service location.</li>

              <li>
                Ensure pets and valuables are secured before technician arrival.
              </li>

              <li>
                Report any issues immediately after service completion.
              </li>
            </ul>

            <h2>6. Limitation of Liability</h2>

            <p>
              HouseCaller is not responsible for indirect or consequential
              damages arising from the use of our services except where required
              by applicable law.
            </p>

            <h2>7. Changes to Terms</h2>

            <p>
              We may update these Terms & Conditions at any time. Continued use
              of our services means you accept the updated terms.
            </p>

            <h2>8. Contact Us</h2>

            <p>
              If you have questions regarding these Terms & Conditions, please
              contact us at support@housecaller.com.
            </p>

          </div>

        </section>

      </div>

      <Footer />
    </>
  );
};

export default TermsConditions;