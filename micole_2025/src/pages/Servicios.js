import { Link } from 'react-router-dom';
import useInView from '../hooks/useInView';

function PaginaServicios() {
  const [refHero, heroVisible] = useInView({ threshold: 0.1 });
  const [refServicios, serviciosVisible] = useInView({ threshold: 0.1 });
  const [refProgramas, programasVisible] = useInView({ threshold: 0.1 });

  return (
    <div className="pagina-servicios pagina-transicion">
      <section ref={refHero} className={`contenido-seccion slide-up ${heroVisible ? 'visible' : ''}`} style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/grupo8.png')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Nuestros Servicios</h1>
          <p>Soluciones educativas integrales para tu familia</p>
        </div>
      </section>

      <section className="seccion-academias">
        <h2 ref={refServicios} className={`slide-up ${serviciosVisible ? 'visible' : ''}`}>Servicios que Ofrecemos</h2>
        <div className="tarjetas-1">
          <div className={`tarjeta-2 slide-up ${serviciosVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div className="imagen-leccion-placeholder"></div>
            <h3>Asesoría Personalizada</h3>
            <p>Te ayudamos a elegir el colegio que mejor se adapte a las necesidades de tu hijo, considerando su personalidad, intereses y ubicación.</p>
          </div>
          <div className={`tarjeta-2 slide-up ${serviciosVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="imagen-leccion-placeholder lesson__matematica"></div>
            <h3>Visitas Guiadas</h3>
            <p>Organizamos visitas a los colegios para que conozcas sus instalaciones, conozcas al personal y vivas la experiencia educativa.</p>
          </div>
          <div className={`tarjeta-2 slide-up ${serviciosVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <div className="imagen-leccion-placeholder lesson__RendimientoAcademico"></div>
            <h3>Apoyo en Admisión</h3>
            <p>Te guiamos en todo el proceso de admisión, desde la preparación de documentos hasta la entrevista con el colegio.</p>
          </div>
        </div>
      </section>

      <section ref={refProgramas} className="seccion-servicio">
        <div className={`seccion-servicio-imagen slide-left ${programasVisible ? 'visible' : ''}`}></div>
        <div className={`seccion-servicio-text slide-right ${programasVisible ? 'visible' : ''}`}>
          <h3>Programas de Refuerzo Académico</h3>
          <p>Ofrecemos programas complementarios de refuerzo en matemáticas, inglés, comunicación y otras áreas para mejorar el rendimiento académico de tu hijo.</p>
          <p>Nuestros programas están diseñados por especialistas y se adaptan al nivel y ritmo de aprendizaje de cada estudiante.</p>
          <Link to="/contacto" className="read-more-btn">SOLICITAR INFORMACIÓN</Link>
        </div>
      </section>
    </div>
  );
}

export default PaginaServicios;
