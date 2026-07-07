import Navbar from "../components/Common/Navbar";
import Hero from "../components/Home/Hero";
import About from "../components/Home/About";
import Services from "../components/Home/Services";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import Location from "../components/Home/Location";
import HowItWorks from "../components/Home/HowItWorks";
import FAQ from "../components/Home/FAQ";
import Footer from "../components/Common/Footer";
import EstimatePopup from "../components/Home/EstimatePopup";


function Home() {
  return (
    <>
      <EstimatePopup />
      <Navbar />
      <Hero />
       <About /> 
       <Services/>
       <WhyChooseUs/>
       <Location/>
       <HowItWorks/>
       <FAQ/>
       <Footer/>
    </>
  );
}

export default Home;