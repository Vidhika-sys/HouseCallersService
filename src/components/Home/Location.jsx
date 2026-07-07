import "../../styles/Location.css";

function Location() {
  return (
    <section className="location-section">

      <div className="container">

        <h2 className="location-title">
          Locations We Serve
        </h2>

        <p className="location-subtitle">
          Housecaller offers professional home services across Noida and
          Bengaluru, supported by trained local professionals familiar with
          city-specific service requirements.
        </p>

        <h3 className="city-heading">
          House Cleaning Services Across Major Cities
        </h3>

        <div className="city-buttons">

          <button className="city-btn">
            Noida
          </button>

          <button className="city-btn">
            Bengaluru
          </button>

        </div>

      </div>

    </section>
  );
}

export default Location;