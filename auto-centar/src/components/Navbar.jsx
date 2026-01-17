import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/akcije">Akcija</Link>
      <Link to="/o-nama" className="our-story">
        <span><img src="https://i.ibb.co/cXh6GXGK/car-logo.png" alt="logo" /></span> Naša priča
      </Link>
      <Link to="/informacije">Informacije</Link>
      <Link to="/ponuda">Ponuda</Link>
    </nav>
  );
}

export default Navbar;