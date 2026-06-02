function Informacion() {
  return (
    <div className="pagina-informacion">
      <section className="contenido-seccion" style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/academia-2.jpg')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Información Educativa</h1>
          <p>Todo lo que necesitas saber sobre el sistema educativo</p>
        </div>
      </section>

      <section className="info-micole">
        <div className="info-text">
          <h3>Sistema Educativo Peruano</h3>
          <p>El sistema educativo en Perú se divide en tres niveles: educación inicial, primaria y secundaria. Ofrecemos información actualizada sobre los mejores colegios, sus metodologías de enseñanza, infraestructura y programas extracurriculares.</p>
          <p>Conoce los requisitos de admisión, calendarios académicos y las diferentes opciones educativas disponibles en tu zona.</p>
        </div>
        <div className="info-image-micole"></div>
      </section>

      <section className="seccion-academias">
        <h2>Recursos Educativos</h2>
        <div className="tarjetas-1">
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder"></div>
            <h3>Guías de Admisión</h3>
            <p>Información completa sobre procesos de admisión, fechas importantes y requisitos.</p>
          </div>
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder lesson__matematica"></div>
            <h3>Comparativas</h3>
            <p>Compara diferentes colegios según ubicación, costos, metodología y resultados.</p>
          </div>
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder lesson__RendimientoAcademico"></div>
            <h3>Testimonios</h3>
            <p>Experiencias reales de padres y estudiantes sobre los colegios recomendados.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Informacion;
