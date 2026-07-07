import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function ContactMap() {

  const position = [12.9716, 77.5946];

  return (

    <section className="map-section">

      <div className="map-container">

        <MapContainer
          center={position}
          zoom={14}
          scrollWheelZoom={false}
          style={{
            height: "500px",
            width: "100%",
            borderRadius: "20px",
          }}
        >

          <TileLayer
            attribution="© OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Marker position={position}>

            <Popup>
              HouseCallers Office
            </Popup>

          </Marker>

        </MapContainer>

      </div>

    </section>

  );
}

export default ContactMap;