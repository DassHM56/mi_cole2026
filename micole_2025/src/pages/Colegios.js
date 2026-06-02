function Colegios() {
  return (
    <div className="pagina-colegios">
      <section className="contenido-seccion" style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/colegio1.jpg')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Los Mejores Colegios del Perú</h1>
          <p>Encuentra la institución educativa ideal para tus hijos</p>
        </div>
      </section>

      <section className="seccion-academias">
        <h2>Colegios Destacados</h2>
        <div className="tarjetas-1">
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder"></div>
            <h3>Colegio Nacional</h3>
            <p>Una de las instituciones más prestigiosas con más de 100 años de excelencia académica.</p>
          </div>
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder lesson__matematica"></div>
            <h3>Colegio Moderno</h3>
            <p>Educación integral con enfoque en tecnología y desarrollo de habilidades del siglo XXI.</p>
          </div>
          <div className="tarjeta-2">
            <div className="imagen-leccion-placeholder lesson__RendimientoAcademico"></div>
            <h3>Colegio Bilingüe</h3>
            <p>Formación bilingüe con programas internacionales y certificación Cambridge.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Colegios;
