import { useState ,useEffect} from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/Login.css";
import Logo from "../assets/Logo.png";
import HomeSectionImage from "../assets/Homesectionimage.png";
import sliderData from "../data/sliderData";

import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaApple,
  FaUser,
  FaLock,
  FaChevronLeft,
  FaChevronRight,
  FaShieldAlt,
  FaClock,
  FaCheckCircle,
  FaWallet,
} from "react-icons/fa";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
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
    nextSlide();
  }, 5000);

  return () => clearInterval(interval);
}, [currentSlide]);

  return (
    <div className="login-page d-flex align-items-center justify-content-center">

      <motion.div
        className="login-container"
        initial={{ opacity: 0, scale: .96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .6 }}
      >
        <div className="row g-0">

          {/* LEFT SIDE */}

          <div className="col-lg-5  login-left">
            <div className="login-content">
            <div className="text-center mb-4">
              <img
                src={Logo}
                alt="Logo"
                width="90"
              />

              <h2 className="fw-bold mt-3">
                Welcome to House Callers
              </h2>

              <p className="text-muted">
                Login to continue to your account
              </p>
            </div>

            <form>

              <div className="mb-3">

                <label className="form-label">
                  Email / Phone Number
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    <FaUser />
                  </span>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Email or Phone"
                  />

                </div>

              </div>

              <div className="mb-2">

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
                    placeholder="Enter Password"
                  />

                  <button
                    type="button"
                    className="btn btn-light border"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}
                  </button>

                </div>

              </div>

              <div className="text-end mb-4">

                <Link
                  to="/forgot-password"
                  className="small text-decoration-none"
                >
                  Forgot Password?
                </Link>

              </div>

              <button
                className="btn btn-login w-100"
              >
                Login
              </button>

            </form>

            <div className="divider my-4">
              <span>or continue with</span>
            </div>

            <div className="row g-0 h-100">

              <div className="col-6">

                <button className="btn btn-outline-secondary w-100">

                  <FaGoogle className="me-2 text-danger" />
                  Google

                </button>

              </div>

              <div className="col-6">

                <button className="btn btn-outline-secondary w-100">

                  <FaApple className="me-2" />
                  Apple

                </button>

              </div>

            </div>

            <div className="text-center mt-4">

              Don't have an account?

              <Link
                className="fw-bold ms-2 text-decoration-none"
                to="/Signup"
              >
                Sign Up
              </Link>

            </div>
          </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="col-lg-7 login-right" style={{backgroundImage: `url(${sliderData[currentSlide].image})`,}}>

            <div className="overlay"></div>

            <div className="content">

              <div className="slider-buttons">

               <button onClick={prevSlide}> <FaChevronLeft /> </button>

               <button onClick={nextSlide}><FaChevronRight /></button>

              </div>

              <motion.div
                className="hero-content"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: .2 }}
              >

                <h1 className="fw-bold" style={{ whiteSpace: "pre-line" }}>{sliderData[currentSlide].title}</h1>

               <p className="mt-3">{sliderData[currentSlide].description}</p>

              </motion.div>

              <div className="dots mt-4"> {sliderData.map((_, index) => (<span key={index} className={currentSlide === index ? "active" : ""} onClick={() => setCurrentSlide(index)} ></span>))}</div>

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

export default Login;