import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Content from "./pages/Content.jsx";
import Info from "./pages/Info.jsx";
import Actions from "./pages/Actions.jsx";
import About from "./pages/About.jsx";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/ponuda" element={<Content />} />
            <Route path="/informacije" element={<Info />} />
            <Route path="/akcije" element={<Actions />} />
            <Route path="/o-nama" element={<About />} />
            <Route path="/" element={<Content />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;