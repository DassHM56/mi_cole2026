import useInView from '../hooks/useInView';

function PaginaSobreNosotros() {
  const [refHero, heroVisible] = useInView({ threshold: 0.1 });
  const [refMision, misionVisible] = useInView({ threshold: 0.1 });
  const [refEquipo, equipoVisible] = useInView({ threshold: 0.1 });

  return (
    <div className="pagina-sobre-nosotros pagina-transicion">
      <section ref={refHero} className={`contenido-seccion slide-up ${heroVisible ? 'visible' : ''}`} style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/padres.jpg')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Sobre Nosotros</h1>
          <p>Conoce nuestra misión y compromiso con la educación</p>
        </div>
      </section>

      <section ref={refMision} className="info-micole">
        <div className={`info-text slide-left ${misionVisible ? 'visible' : ''}`}>
          <h3>Nuestra Misión</h3>
          <p>En Mi Cole nos dedicamos a ayudar a las familias peruanas a encontrar la mejor opción educativa para sus hijos. Creemos que cada niño merece acceso a una educación de calidad que le permita desarrollar todo su potencial.</p>
          <p>Nuestro equipo de expertos evalúa constantemente las instituciones educativas, analizando su infraestructura, metodología de enseñanza, resultados académicos y ambiente escolar para brindarte información confiable y actualizada.</p>
        </div>
        <div className={`info-image-micole slide-right ${misionVisible ? 'visible' : ''}`}></div>
      </section>

      <section ref={refEquipo} className="seccion-servicio">
        <div className={`seccion-servicio-imagen slide-left ${equipoVisible ? 'visible' : ''}`}></div>
        <div className={`seccion-servicio-text slide-right ${equipoVisible ? 'visible' : ''}`}>
          <h3>Nuestro Equipo</h3>
          <p>Contamos con un equipo multidisciplinario de educadores, psicólogos y especialistas en orientación vocacional que trabajan juntos para ofrecerte la mejor asesoría educativa.</p>
          <p>Más de 10 años de experiencia nos respaldan ayudando a familias a tomar la mejor decisión educativa para sus hijos.</p>
        </div>
      </section>
    </div>
  );
}

export default PaginaSobreNosotros;
