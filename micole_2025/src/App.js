import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Colegios from './pages/Colegios';
import DetalleColegio from './pages/DetalleColegio';
import Informacion from './pages/Informacion';
import PaginaSobreNosotros from './pages/SobreNosotros';
import Contacto from './pages/Contacto';
import PaginaServicios from './pages/Servicios';
import Auth from './pages/Auth';

function AppLayout({ children }) {
  return (
    <div className="App">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />

        <Route path="/home" element={
          <ProtectedRoute>
            <AppLayout><Home /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/colegios" element={
          <AppLayout><Colegios /></AppLayout>
        } />
        <Route path="/colegio/:id" element={
          <AppLayout><DetalleColegio /></AppLayout>
        } />
        <Route path="/informacion" element={
          <AppLayout><Informacion /></AppLayout>
        } />
        <Route path="/sobre-nosotros" element={
          <AppLayout><PaginaSobreNosotros /></AppLayout>
        } />
        <Route path="/contacto" element={
          <AppLayout><Contacto /></AppLayout>
        } />
        <Route path="/servicios" element={
          <AppLayout><PaginaServicios /></AppLayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
