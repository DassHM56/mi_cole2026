function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-logo">
          <h1>Mi Cole</h1>
          <p>Brindamos información actualizada sobre los mejores colegios para tus hijos, ayudándote a tomar la mejor decisión educativa.</p>
          <div className="social-icons">
            <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
        
        <div className="footer-enlaces">
          <h3>Enlaces</h3>
          <ul>
            <li><a href="#">Colegios</a></li>
            <li><a href="#">Información</a></li>
            <li><a href="#">Sobre Nosotros</a></li>
            <li><a href="#">Contacto</a></li>
            <li><a href="#">Servicios</a></li>
          </ul>
        </div>
        
        <div className="footer-contacto">
          <h3>Contacto</h3>
          <p><i className="fas fa-map-marker-alt"></i> Av. Las Palmeras 123, Lima, Perú</p>
          <p><i className="fas fa-phone-alt"></i> +51 987 654 321</p>
          <p><i className="fas fa-envelope"></i> info@micole.edu.pe</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} MiCole. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
