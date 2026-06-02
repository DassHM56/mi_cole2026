import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Colegios from './pages/Colegios';
import DetalleColegio from './pages/DetalleColegio';
import Informacion from './pages/Informacion';
import PaginaSobreNosotros from './pages/SobreNosotros';
import Contacto from './pages/Contacto';
import PaginaServicios from './pages/Servicios';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/colegios" element={<Colegios />} />
          <Route path="/colegio/:id" element={<DetalleColegio />} />
          <Route path="/informacion" element={<Informacion />} />
          <Route path="/sobre-nosotros" element={<PaginaSobreNosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/servicios" element={<PaginaServicios />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
