import { useState } from "react";
import "../../styles/About.css";
import AboutImage from "../../assets/service_team.webp";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="about">
      <div className="about-container">

        <div className="about-left">

          {/* Existing Content */}
          <h2>
            Your Trusted Platform for
            <br />
            Professional Home Services
            <br />
            Near You
          </h2>

          <p>
            Housecaller is a modern home service platform built to simplify the
            way homeowners find reliable service professionals. We bring
            skilled, verified, and experienced experts directly to your
            doorstep, ensuring every service is delivered with
            professionalism, transparency, and care.
          </p>

          <p>
            From routine home maintenance to urgent repair needs,
            Housecaller helps you book the right service quickly
            and confidently. We believe home services should
            be stress-free.
          </p>

          {/* Read More Content */}
          {showMore && (
            <div className="about-read-more">

              <h3>Building Better Homes with Trusted Professionals</h3>

              <p>
                Every home deserves expert care. Housecaller connects homeowners
                with trusted professionals who deliver reliable, high-quality
                home services through one simple and secure platform.
              </p>

              <p>
                Our verified experts specialize in plumbing, electrical work,
                carpentry, painting, home cleaning, AC servicing, appliance
                repair, pest control, and many other essential home services.
              </p>

              <p>
                We are committed to providing transparent pricing, timely
                service, exceptional workmanship, and complete customer
                satisfaction. Whether it's a small repair or a major home
                improvement project, Housecaller ensures a smooth and
                hassle-free experience.
              </p>

            </div>
          )}

          {/* Button */}
          <button
            className="about-btn"
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "← Back" : "Read More"}
          </button>

        </div>

        <div className="about-right">
          <img src={AboutImage} alt="About Housecaller" />
        </div>

      </div>
    </section>
  );
}

export default About;