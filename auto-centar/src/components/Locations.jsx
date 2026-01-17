import locations from "../data/locations.jsx";

function Locations() {
  return (
    <div className="locations-section">
      <div className="locations-background">
        <div className="locations-container">
          <div className="location-card-wrapper">
            <h2 className="locations-title">Prodajne lokacije</h2>
            <div className="location-card first-location">
              <strong>{locations[0].name}</strong>
              <p><strong>Adresa:</strong> <span className="address-text">{locations[0].address}, {locations[0].city}</span></p>
            </div>
          </div>
          {locations.slice(1).map((l, index) => (
            <div key={index + 1} className="location-card">
              <strong>{l.name}</strong>
              <p><strong>Adresa:</strong> <span className="address-text">{l.address}, {l.city}</span></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Locations;