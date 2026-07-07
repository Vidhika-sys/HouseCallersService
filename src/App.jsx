import { Routes, Route } from "react-router-dom";
import Home from "./screens/Home";
import Login from "./screens/Login";
import Signup from "./screens/Signup";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndCondition from "./pages/termsandcondition";
import Investor from "./pages/Investor";
import PartnerRegistration from "./pages/PartnerRegisteration";
import Contact from "./pages/Contact";
import About from "./pages/AboutDetails";
import HouseCleaning from "./pages/HouseCleaning";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-and-conditions" element={<TermsAndCondition />} />
      <Route path="/investors" element={<Investor />} />
      <Route path="/partner-registration" element={<PartnerRegistration />}/>
      <Route path="/contact" element={<Contact />} />
      <Route path="/about" element={<About />} />
       <Route path="/house-cleaning" element={<HouseCleaning />} />
    </Routes>
  );
}

export default App;