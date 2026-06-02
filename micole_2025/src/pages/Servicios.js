function PaginaServicios() {
  return (
    <div className="pagina-servicios">
      <section className="contenido-seccion" style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/grupo8.png')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Nuestros Servicios</h1>
          <p>Soluciones educativas integrales para tu familia</p>
        </div>
      </section>

      <section className="seccion-academias">
        <h2>Servicios que Ofrecemos</h2>
        <div className="tarjetas-1">
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder"></div>
            <h3>Asesoría Personalizada</h3>
            <p>Te ayudamos a elegir el colegio que mejor se adapte a las necesidades de tu hijo, considerando su personalidad, intereses y ubicación.</p>
          </div>
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder lesson__matematica"></div>
            <h3>Visitas Guiadas</h3>
            <p>Organizamos visitas a los colegios para que conozcas sus instalaciones, conozcas al personal y vivas la experiencia educativa.</p>
          </div>
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder lesson__RendimientoAcademico"></div>
            <h3>Apoyo en Admisión</h3>
            <p>Te guiamos en todo el proceso de admisión, desde la preparación de documentos hasta la entrevista con el colegio.</p>
          </div>
        </div>
      </section>

      <section className="seccion-servicio">
        <div className="seccion-servicio-imagen"></div>
        <div className="seccion-servicio-text">
          <h3>Programas de Refuerzo Académico</h3>
          <p>Ofrecemos programas complementarios de refuerzo en matemáticas, inglés, comunicación y otras áreas para mejorar el rendimiento académico de tu hijo.</p>
          <p>Nuestros programas están diseñados por especialistas y se adaptan al nivel y ritmo de aprendizaje de cada estudiante.</p>
          <button className="read-more-btn">SOLICITAR INFORMACIÓN</button>
        </div>
      </section>
    </div>
  );
}

export default PaginaServicios;
