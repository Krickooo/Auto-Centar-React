import Locations from "../components/Locations.jsx";
import Cars from "../components/Cars.jsx";

function Content() {
  return (
    <div className="content-page">
      <Locations />
      <div className="cars-container">
        <Cars />
      </div>
    </div>
  );
}

export default Content;