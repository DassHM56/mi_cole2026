import { Link } from 'react-router-dom';
import useInView from '../hooks/useInView';

function Servicios() {
  const [refImagen, imagenVisible] = useInView({ threshold: 0.1 });
  const [refTexto, textoVisible] = useInView({ threshold: 0.1 });

  return (
    <section className="seccion-servicio">
      <div ref={refImagen} className={`seccion-servicio-imagen slide-left ${imagenVisible ? 'visible' : ''}`}></div>
      <div ref={refTexto} className={`seccion-servicio-text slide-right ${textoVisible ? 'visible' : ''}`}>
        <h3>Brindamos servicios de calidad para tu hijo</h3>
        <p>En Mi Cole buscamos por ti la mejor calidad de estudio, para que puedas tener un mejor rendimiento academico, y asi poder tener un futuro mas brillante dando la informacion de los mejores colegios de Perú tambien armamos la mejor estudio academico para tu hijo escribanos en nuestras redes sociales precione el boton para saber mas información</p>
        <Link to="/servicios" className="read-more-btn">Servicio</Link>
      </div>
    </section>
  );
}

export default Servicios;
