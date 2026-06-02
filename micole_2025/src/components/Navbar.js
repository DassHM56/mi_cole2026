import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="cabecera-seccion">
      <Link to="/" className="logo-container">
        <h1>Mi Cole</h1>
        <i className="fas fa-user-graduate logo-icon"></i>
      </Link>
      <nav className="cabecera-navegacion">
        <ul>
          <li><Link to="/colegios">Colegios</Link></li>
          <li><Link to="/informacion">Información</Link></li>
          <li><Link to="/sobre-nosotros">Sobre Nosotros</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
          <li><Link to="/servicios">Servicios</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
