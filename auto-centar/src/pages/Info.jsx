import Locations from "../components/Locations.jsx";

function Info() {
  return (
    <div className="info-page">
      <h2>Informacije</h2>
      <p>
        Auto centar sa dugogodišnjom tradicijom u prodaji i servisiranju automobila. 
        Nudimo širok asortiman kvalitetnih vozila i profesionalnu uslugu. Naš tim stručnjaka 
        je uvek spreman da vam pomogne u pronalaženju vozila koje najbolje odgovara vašim potrebama.
      </p>
      <Locations />
    </div>
  );
}

export default Info;