import "../../styles/Hero.css";
import HeroImage from "../../assets/HeroImage.png";

function Hero() {
  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");

    if (servicesSection) {
      servicesSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (

<section
id="home"
className="hero"
style={{backgroundImage:`url(${HeroImage})`}}
>

<div className="overlay">

<div className="hero-content">

<h1>

HouseCaller – Reliable
<br/>

Home Services,
<br/>

Delivered With Care

</h1>

<p>

Book trusted home service professionals
in just a few clicks.

</p>

<div className="hero-buttons">

<button
  className="primary-btn"
  onClick={() =>
    window.open(
      "https://play.google.com/store/apps/details?id=com.housecaller.customer",
      "_blank")}
  >
  Book Now
</button>

<button className="secondary-btn" onClick={scrollToServices}>
  Explore Services
</button>

</div>

</div>

</div>

</section>

  );

}

export default Hero;