import { useLocation, useNavigate } from "react-router-dom";
import cars from "../data/cars.jsx";

function Cars() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const selectedId = params.get("auto") || "dream";
  const selectedCar = cars.find(c => c.id === selectedId) || cars[0];

  const handleCarClick = (carId) => {
    navigate(`/ponuda?auto=${carId}`);
  };

  return (
    <div className="cars-section">
      <div className="car-main-image">
        <img src={selectedCar.image} alt={selectedCar.model.name} />
      </div>
      
      <div className="car-details-info">
        <div className="price-header">
          <h3>Izračunaj cenu svog auta iz snova</h3>
          <p className="starting-price">Počevši od {selectedCar.price.fromEUR.toLocaleString('de-DE')}€</p>
        </div>
        
        <div className="car-specs">
          <div className="specs-column">
            <p><strong>Model automobila:</strong> {selectedCar.model.name}</p>
            <p><strong>Boja automobila:</strong> 
              <span className="color-swatch" style={{backgroundColor: selectedCar.colorHex}}></span>
              {selectedCar.colorHex}
            </p>
            <p><strong>Opseg cene:</strong> {selectedCar.price.fromEUR.toLocaleString('de-DE')}€ - {selectedCar.price.toEUR.toLocaleString('de-DE')}€</p>
          </div>
          
          <div className="specs-column">
            <p><strong>Tip motora:</strong> {selectedCar.defaultEngine.charAt(0).toUpperCase() + selectedCar.defaultEngine.slice(1)}</p>
            <p><strong>Tip boje automobila:</strong> {selectedCar.finish === "sjajna" ? "Sjajna boja" : "Mat boja"}</p>
            <p><strong>Kontakt mejl:</strong> primer@email.com</p>
          </div>
        </div>
      </div>
      
      <div className="cars-thumbnails">
        {cars.map(c => (
          <div 
            key={c.id} 
            className={c.id === selectedId ? "car-thumbnail active" : "car-thumbnail"}
            onClick={() => handleCarClick(c.id)}
          >
            <img src={c.image} alt={c.model.name} />
            <p>Već od</p>
            <p className="price">{c.price.fromEUR.toLocaleString('de-DE')}€</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cars;