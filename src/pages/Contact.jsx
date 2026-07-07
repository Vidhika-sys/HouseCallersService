import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";

import ContactInfo from "../components/Contact/ContactInfo";
import ContactForm from "../components/Contact/ContactForm";
// import ContactMap from "../components/Contact/ContactMap"; // Part 4
import ContactMap from "../components/Contact/ContactMap";

import Banner from "../assets/about-us-image.webp";

import { Link } from "react-router-dom";

import "../styles/Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <section
        className="contact-hero"
        style={{ backgroundImage: `url(${Banner})` }}
      >
        <div className="contact-overlay">

          <div className="contact-hero-content">

            <h1>Contact Us</h1>

            <div className="breadcrumb">

              <Link to="/">Home</Link>

              <span>/</span>

              <span className="active">
                Contact Us
              </span>

            </div>

          </div>

        </div>

      </section>

      <ContactInfo />

      <ContactForm />
{/* 
      <ContactMap /> */}

      <Footer />

    </>
  );
}

export default Contact;