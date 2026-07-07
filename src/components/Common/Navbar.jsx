import { Link } from "react-router-dom";
import "../../styles/Navbar.css";
import Logo from "../../assets/Logo.png";
function Navbar() {
  return (
    <header className="custom-navbar">

      <div className="logo">
        <Link to="/">
          <img src={Logo} alt="HouseCallers Logo" />
        </Link>
      </div>

      <ul className="nav-links">

        <li><Link to="/">Home</Link></li>

         {/* Services Dropdown */}
      <li className="dropdown">
        <span className="dropbtn">
             Services ▾
        </span>

        <div className="dropdown-content">
          <Link >Electrician</Link>
          <Link >Plumbing</Link>
          <Link to="/house-cleaning">House Cleaning</Link>
          <Link >Deep Cleaning</Link>
          <Link >AC Services</Link>
        </div>
      </li>

        <li><Link to="/location">Location</Link></li>

        <li><Link to="/contact">Contact Us</Link></li>

        <li>
                     <Link to="/investors" className="footer-link">
                       Investors
                     </Link>
                    </li>

        <li>
          <a
            href="https://play.google.com/store/apps/details?id=com.housecaller.customer"
            target="_blank"
            rel="noopener noreferrer"
          >
           Book Now
          </a>
        </li>

        <li><Link to="/company">Company</Link></li>

        <li>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </li>

      </ul>

    </header>
  );
}

export default Navbar;