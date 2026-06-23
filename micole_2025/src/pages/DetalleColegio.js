import { useParams, Link } from 'react-router-dom';
import useColegio from '../hooks/useColegio';
import useInView from '../hooks/useInView';

function DetalleColegio() {
  const { id } = useParams();
  const { colegio, loading, error } = useColegio(id);

  const [refHero, heroVisible] = useInView({ threshold: 0.1 });
  const [refInfo, infoVisible] = useInView({ threshold: 0.1 });
  const [refCaracteristicas, caracteristicasVisible] = useInView({ threshold: 0.1 });

  if (loading) {
    return (
      <div className="pagina-detalle pagina-transicion">
        <section className="contenido-seccion" style={{height: '40vh'}}>
          <div className="contenido-tarjeta">
            <h1>Cargando...</h1>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pagina-detalle pagina-transicion">
        <section className="contenido-seccion" style={{height: '40vh'}}>
          <div className="contenido-tarjeta">
            <h1>Error</h1>
            <p>{error}</p>
            <Link to="/colegios" className="read-more-btn" style={{marginTop: '20px', display: 'inline-block'}}>
              Volver a Colegios
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (!colegio) {
    return (
      <div className="pagina-detalle pagina-transicion">
        <section className="contenido-seccion" style={{height: '40vh'}}>
          <div className="contenido-imagen" style={{backgroundImage: "url('./img/colegio-1.png')"}}></div>
          <div className="contenido-overlay"></div>
          <div className="contenido-tarjeta">
            <h1>Colegio no encontrado</h1>
            <p>Lo sentimos, el colegio que buscas no existe.</p>
            <Link to="/colegios" className="read-more-btn" style={{marginTop: '20px', display: 'inline-block'}}>
              Volver a Colegios
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pagina-detalle pagina-transicion">
      <section ref={refHero} className={`contenido-seccion slide-up ${heroVisible ? 'visible' : ''}`} style={{height: '50vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: `url(${colegio.imagen_url})`}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <Link to="/colegios" className="volver-colegios">
            <i className="fas fa-arrow-left"></i> Volver a Colegios
          </Link>
          <h1>{colegio.nombre}</h1>
          <p>
            <i className="fas fa-map-marker-alt" style={{marginRight: '8px'}}></i>
            {colegio.ubicacion}
          </p>
        </div>
      </section>

      <section ref={refInfo} className={`info-micole slide-up ${infoVisible ? 'visible' : ''}`}>
        <div className="info-text">
          <h3>Información General</h3>
          <div className="detalle-info-grid">
            <div className="detalle-info-item">
              <i className="fas fa-graduation-cap"></i>
              <div>
                <strong>Niveles Educativos</strong>
                <p>{colegio.niveles.join(', ')}</p>
              </div>
            </div>
            <div className="detalle-info-item">
              <i className="fas fa-dollar-sign"></i>
              <div>
                <strong>Mensualidad Aproximada</strong>
                <p>S/ {colegio.mensualidad_aprox}</p>
              </div>
            </div>
            <div className="detalle-info-item">
              <i className="fas fa-star"></i>
              <div>
                <strong>Calificación de Padres</strong>
                <p>
                  {'⭐'.repeat(Math.floor(colegio.calificacion_promedio))} 
                  {' '}
                  {colegio.calificacion_promedio}/5
                  {' '}
                  ({colegio.cantidad_resenas || 0} reseñas)
                </p>
              </div>
            </div>
            <div className="detalle-info-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <strong>Ubicación</strong>
                <p>{colegio.ubicacion}</p>
              </div>
            </div>
          </div>
          {colegio.descripcion && (
            <div style={{marginTop: '30px'}}>
              <h3>Descripción</h3>
              <p>{colegio.descripcion}</p>
            </div>
          )}
        </div>
        <div className="info-image-micole" style={{backgroundImage: `url(${colegio.imagen_url})`}}></div>
      </section>

      <section ref={refCaracteristicas} className="seccion-academias">
        <h2 className={`slide-up ${caracteristicasVisible ? 'visible' : ''}`}>Características Destacadas</h2>
        <div className="tarjetas-1">
          <div className={`tarjeta-2 slide-up ${caracteristicasVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div className="imagen-leccion-placeholder"></div>
            <h3>Excelencia Académica</h3>
            <p>Programas educativos de alta calidad con docentes calificados y metodologías innovadoras.</p>
          </div>
          <div className={`tarjeta-2 slide-up ${caracteristicasVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="imagen-leccion-placeholder lesson__matematica"></div>
            <h3>Infraestructura Moderna</h3>
            <p>Instalaciones equipadas con tecnología de punta para el aprendizaje integral de los estudiantes.</p>
          </div>
          <div className={`tarjeta-2 slide-up ${caracteristicasVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <div className="imagen-leccion-placeholder lesson__RendimientoAcademico"></div>
            <h3>Actividades Extracurriculares</h3>
            <p>Amplia variedad de deportes, arte, música y clubes para el desarrollo integral del estudiante.</p>
          </div>
        </div>
        <div style={{marginTop: '40px', textAlign: 'center'}}>
          <Link to="/contacto" className="read-more-btn">
            SOLICITAR INFORMACIÓN
          </Link>
        </div>
      </section>
    </div>
  );
}

export default DetalleColegio;
