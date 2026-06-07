import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setUsuario(authService.obtenerUsuario());
  }, []);

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  const handleLogout = () => {
    authService.logout();
    setUsuario(null);
    cerrarMenu();
    navigate('/');
  };

  return (
    <div className="cabecera-seccion">
      <Link to={usuario ? "/home" : "/"} className="logo-container" onClick={cerrarMenu}>
        <h1>Mi Cole</h1>
        <i className="fas fa-user-graduate logo-icon"></i>
      </Link>
      
      <button className="menu-hamburguesa" onClick={toggleMenu} aria-label="Abrir menú">
        <i className={`fas ${menuAbierto ? 'fa-times' : 'fa-bars'}`}></i>
      </button>

      <nav className={`cabecera-navegacion ${menuAbierto ? 'menu-abierto' : ''}`}>
        <ul>
          {usuario && <li><Link to="/home" onClick={cerrarMenu}>Inicio</Link></li>}
          <li><Link to="/colegios" onClick={cerrarMenu}>Colegios</Link></li>
          <li><Link to="/informacion" onClick={cerrarMenu}>Información</Link></li>
          <li><Link to="/sobre-nosotros" onClick={cerrarMenu}>Sobre Nosotros</Link></li>
          <li><Link to="/contacto" onClick={cerrarMenu}>Contacto</Link></li>
          <li><Link to="/servicios" onClick={cerrarMenu}>Servicios</Link></li>
          {usuario ? (
            <>
              <li className="nav-usuario">
                <i className="fas fa-user-circle"></i> {usuario.nombre}
              </li>
              <li>
                <button onClick={handleLogout} className="nav-logout-btn">
                  <i className="fas fa-sign-out-alt"></i> Cerrar Sesión
                </button>
              </li>
            </>
          ) : (
            <li><Link to="/" onClick={cerrarMenu} className="nav-auth-btn">Iniciar Sesión</Link></li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
