import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <div className="cabecera-seccion">
      <Link to="/" className="logo-container" onClick={cerrarMenu}>
        <h1>Mi Cole</h1>
        <i className="fas fa-user-graduate logo-icon"></i>
      </Link>
      
      <button className="menu-hamburguesa" onClick={toggleMenu} aria-label="Abrir menú">
        <i className={`fas ${menuAbierto ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      <nav className={`cabecera-navegacion ${menuAbierto ? 'menu-abierto' : ''}`}>
        <ul>
          <li><Link to="/colegios" onClick={cerrarMenu}>Colegios</Link></li>
          <li><Link to="/informacion" onClick={cerrarMenu}>Información</Link></li>
          <li><Link to="/sobre-nosotros" onClick={cerrarMenu}>Sobre Nosotros</Link></li>
          <li><Link to="/contacto" onClick={cerrarMenu}>Contacto</Link></li>
          <li><Link to="/servicios" onClick={cerrarMenu}>Servicios</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
