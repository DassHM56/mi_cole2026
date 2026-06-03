import { Link } from 'react-router-dom';
import useInView from '../hooks/useInView';

function SobreNosotros() {
  const [refTexto, textoVisible] = useInView({ threshold: 0.1 });
  const [refImagen, imagenVisible] = useInView({ threshold: 0.1 });

  return (
    <section className="info-micole">
      <div ref={refTexto} className={`info-text slide-left ${textoVisible ? 'visible' : ''}`}>
        <h3>Mi Cole buscamos por ti la mejor calidad de estudio</h3>
        <p>En mi colegio buscamos por ti la mejor calidad de estudio, para que puedas tener un mejor rendimiento academico, y asi poder tener un futuro mas brillante dando la informacion de los mejores colegios de Perú</p>
        <Link to="/sobre-nosotros" className="read-more-btn">SOBRE NOSOTROS</Link>
      </div>
      <div ref={refImagen} className={`info-image-micole slide-right ${imagenVisible ? 'visible' : ''}`}></div>
    </section>
  );
}

export default SobreNosotros;
