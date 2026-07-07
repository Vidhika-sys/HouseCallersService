import React from "react";
import "../styles/privacypolicy.css";

import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";
import banner from "../assets/about-us-image.webp";
//Frontend\my-react-app\src\assets\about-us-image.webp

const PrivacyPolicy = () => {
  return (
    <>
      <Navbar />

      <div className="privacy-page">

        {/* Hero Section */}

        <section
          className="privacy-hero"
          style={{
            backgroundImage: `url(${banner})`,
          }}
        >
          <div className="hero-overlay"></div>

          <div className="hero-content">

            <h1>Privacy Policy</h1>

            <div className="breadcrumb">
             
               <a href="/">Home</a> <span>/</span> <a href="/privacy-policy">Privacy Policy</a>
            </div>

          </div>
        </section>

        {/* Content */}

        <section className="privacy-container">

          <div className="policy-card">

            <h2>1. Introduction</h2>

            <p>
              At HouseCaller, your privacy is our priority. This Privacy Policy
              explains how we collect, use, and protect your personal
              information whenever you use our website or book our home
              services.
            </p>

            <h2>2. Information We Collect</h2>

            <ul>
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
              <li>Home Address</li>
              <li>Booking Details</li>
              <li>Payment Information</li>
              <li>Device & Browser Information</li>
            </ul>

            <h2>3. How We Use Your Information</h2>

            <ul>
              <li>Provide requested home services.</li>
              <li>Schedule appointments.</li>
              <li>Process secure payments.</li>
              <li>Improve customer experience.</li>
              <li>Send service updates and offers.</li>
            </ul>

            <h2>4. Sharing Information</h2>

            <p>
              HouseCaller never sells your personal information. We only share
              your information with trusted partners required to complete your
              requested service or comply with legal obligations.
            </p>

            <h2>5. Cookies</h2>

            <p>
              We use cookies to improve website performance, personalize your
              experience, and analyze website traffic.
            </p>

            <h2>6. Data Security</h2>

            <p>
              We use industry-standard encryption and security practices to
              protect your personal information from unauthorized access.
            </p>

            <h2>7. Your Rights</h2>

            <ul>
              <li>Access your information.</li>
              <li>Update your profile.</li>
              <li>Delete your account.</li>
              <li>Request a copy of your stored data.</li>
            </ul>

            <h2>8. Contact Us</h2>

            <p>
              If you have any questions regarding this Privacy Policy, please
              contact our support team at support@housecaller.com.
            </p>

          </div>

        </section>

      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;