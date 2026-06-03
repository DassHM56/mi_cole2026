import { Link } from 'react-router-dom';
import useInView from '../hooks/useInView';

function Academias() {
  const [refTitulo, tituloVisible] = useInView({ threshold: 0.1 });
  const [refTarjetas, tarjetasVisible] = useInView({ threshold: 0.1 });

  return (
    <section className="seccion-academias">
      <h2 ref={refTitulo} className={`slide-up ${tituloVisible ? 'visible' : ''}`}>
        Las mejores academias de Perú
      </h2>
      <div ref={refTarjetas} className="tarjetas-1">
        <div className={`tarjeta-2 slide-up ${tarjetasVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          <div className="imagen-leccion-placeholder"></div>
          <h3>Academia de Inglés</h3>
          <p>Aprende inglés con los mejores profesores de Perú, gramatica, vocabulario, conversacion, etc</p>
        </div>
        <div className={`tarjeta-2 slide-up ${tarjetasVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <div className="imagen-leccion-placeholder lesson__matematica"></div>
          <h3>Aprende Matemática</h3>
          <p>Aprende matemática con los mejores profesores de Perú razonamiento matematico, aritmetica, algebra, geometria, trigonometria, calculo, etc</p>
        </div>
        <div className={`tarjeta-2 slide-up ${tarjetasVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
          <div className="imagen-leccion-placeholder lesson__RendimientoAcademico"></div>
          <h3>Rendimiento Académico</h3>
          <p>Mejor en los cursos que no sientes que no aprendes, aqui tienes la solucion aqui te mostraremos la forma de mejorar tu rendimiento academico</p>
        </div>
      </div>
      <Link to="/informacion" className="read-more-btn">MAS INFORMACIÓN</Link>
    </section>
  );
}

export default Academias;
