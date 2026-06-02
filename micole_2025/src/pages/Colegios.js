import colegiosData from '../data/colegiosData';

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
          {colegiosData.map((colegio) => (
            <div key={colegio.id} className="tarjeta-2">
              <div 
                className="imagen-leccion-placeholder"
                style={{backgroundImage: `url(${colegio.imagen})`}}
              ></div>
              <h3>{colegio.nombre}</h3>
              <p style={{padding: '0 20px', fontSize: '0.9em', color: '#666', margin: '0'}}>
                <i className="fas fa-map-marker-alt" style={{marginRight: '5px', color: '#F39C12'}}></i>
                {colegio.ubicacion}
              </p>
              <p style={{padding: '10px 20px 5px 20px', fontSize: '0.95em', margin: '0'}}>
                <strong>Niveles:</strong> {colegio.niveles.join(', ')}
              </p>
              <p style={{padding: '5px 20px', fontSize: '0.95em', margin: '0'}}>
                <strong>Mensualidad:</strong> S/ {colegio.mensualidadAprox}
              </p>
              <p style={{padding: '5px 20px 20px 20px', fontSize: '0.95em', margin: '0'}}>
                <strong>Calificación:</strong> {'⭐'.repeat(Math.floor(colegio.calificacionPadres))} {colegio.calificacionPadres}/5
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Colegios;
