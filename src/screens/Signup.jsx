import { useState ,useEffect} from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import sliderData from "../data/sliderData";
import "../styles/signup.css";

import Logo from "../assets/Logo.png";
import HomeSectionImage from "../assets/Homesectionimage.png";

import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaApple,
  FaUser,
  FaLock,
  FaEnvelope,
  FaPhoneAlt,
  FaChevronLeft,
  FaChevronRight,
  FaShieldAlt,
  FaClock,
  FaCheckCircle,
  FaWallet,
} from "react-icons/fa";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const nextSlide = () => {
  setCurrentSlide((prev) =>
    prev === sliderData.length - 1 ? 0 : prev + 1
  );
};

const prevSlide = () => {
  setCurrentSlide((prev) =>
    prev === 0 ? sliderData.length - 1 : prev - 1
  );
};
useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) =>
      prev === sliderData.length - 1 ? 0 : prev + 1
    );
  }, 4000); // Change slide every 4 seconds

  return () => clearInterval(interval);
}, []);

  return (
    <div className="signup-page d-flex align-items-center justify-content-center">

      <motion.div
        className="signup-container"
        initial={{ opacity: 0, scale: .96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .6 }}
      >

        <div className="row g-0">

          {/* LEFT */}

          <div className="col-lg-5 signup-left">

            <div className="signup-content">

              <div className="text-center mb-4">

                <img src={Logo} alt="Logo" width="170" />

                <h2 className="fw-bold mt-4">
                  Create Your Account
                </h2>

                <p className="text-muted">
                  Join HouseCaller and book trusted home services.
                </p>

              </div>

              <form>

                {/* Full Name */}

                <div className="mb-3">

                  <label className="form-label">
                    Full Name
                  </label>

                  <div className="input-group">

                    <span className="input-group-text">
                      <FaUser />
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                    />

                  </div>

                </div>

                {/* Email */}

                <div className="mb-3">

                  <label className="form-label">
                    Email Address
                  </label>

                  <div className="input-group">

                    <span className="input-group-text">
                      <FaEnvelope />
                    </span>

                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />

                  </div>

                </div>

                {/* Phone */}

                <div className="mb-3">

                  <label className="form-label">
                    Phone Number
                  </label>

                  <div className="input-group">

                    <span className="input-group-text">
                      <FaPhoneAlt />
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your phone number"
                    />

                  </div>

                </div>

                {/* Password */}

                <div className="mb-3">

                  <label className="form-label">
                    Password
                  </label>

                  <div className="input-group">

                    <span className="input-group-text">
                      <FaLock />
                    </span>

                    <input
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Create password"
                    />

                    <button
                      type="button"
                      className="password-btn"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>

                  </div>

                </div>

                {/* Confirm Password */}

                <div className="mb-3">

                  <label className="form-label">
                    Confirm Password
                  </label>

                  <div className="input-group">

                    <span className="input-group-text">
                      <FaLock />
                    </span>

                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      className="form-control"
                      placeholder="Confirm password"
                    />

                    <button
                      type="button"
                      className="password-btn"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>

                  </div>

                </div>

                <div className="form-check mb-4">

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="terms"
                  />

                  <label
                    className="form-check-label"
                    htmlFor="terms"
                  >
                    I agree to the{" "}
                    <Link to="#">Terms & Conditions</Link>{" "}
                    and{" "}
                    <Link to="#">Privacy Policy</Link>
                  </label>

                </div>

                <button className="btn btn-signup w-100">
                  Create Account
                </button>

              </form>

              <div className="divider my-4">
                <span>or continue with</span>
              </div>

              <div className="row">

                <div className="col-6">

                  <button className="btn social-btn w-100">

                    <FaGoogle className="me-2 text-danger" />
                    Google

                  </button>

                </div>

                <div className="col-6">

                  <button className="btn social-btn w-100">

                    <FaApple className="me-2" />
                    Apple

                  </button>

                </div>

              </div>

              <div className="text-center mt-4">

                Already have an account?

                <Link
                  to="/login"
                  className="fw-bold ms-2 text-decoration-none"
                >
                  Login
                </Link>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div
            className="col-lg-7 signup-right"
            style={{ backgroundImage:`url(${sliderData[currentSlide].image})`}}
          >

            <div className="content">

              <div className="slider-buttons">

              <button onClick={prevSlide}> <FaChevronLeft /></button>

              <button onClick={nextSlide}> <FaChevronRight /> </button>

            </div>

            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
            >

               <h1 style={{ whiteSpace: "pre-line" }}>{sliderData[currentSlide].title} </h1>

<p>{sliderData[currentSlide].description}</p>

              </motion.div>

              <div className="dots">{sliderData.map((_, index) => (<span key={index}className={currentSlide === index ? "active" : ""}onClick={() => setCurrentSlide(index)}></span>))}
              </div>

              <div className="feature-box row text-center">

                <div className="col">
                  <FaShieldAlt size={28} />
                  <p>Verified Professionals</p>
                </div>

                <div className="col">
                  <FaClock size={28} />
                  <p>On-Time Service</p>
                </div>

                <div className="col">
                  <FaCheckCircle size={28} />
                  <p>Quality Assured</p>
                </div>

                <div className="col">
                  <FaWallet size={28} />
                  <p>Secure Payments</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </motion.div>

    </div>
  );
};

export default Signup;