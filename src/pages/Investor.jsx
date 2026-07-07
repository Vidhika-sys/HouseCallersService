import Navbar from "../components/Common/Navbar";
import Footer from "../components/Common/Footer";

import Partner from "../components/Investors/Partner";
import ItWorks from "../components/Investors/ItWorks";
import CTASection from "../components/Investors/CTASection";

import Banner from "../assets/about-us-image.webp";

import "../styles/Investor.css";

function Investor() {
  return (
    <>

      <Navbar />

      {/* Hero Banner */}

      <section
        className="investor-hero"
        style={{ backgroundImage: `url(${Banner})` }}
      >
        <div className="overlay">

          <h1>Investors</h1>

          <p>
            <a href="/">Home</a> <span>/</span> <a href="/investors">Investors</a>
          </p>

        </div>
      </section>

      {/* Page Sections */}

      <Partner /> 
      <ItWorks />
      <CTASection />
      <Footer />

    </>
  );
}

export default Investor;