import useInView from '../hooks/useInView';

function Hero() {
  const [ref, isVisible] = useInView({ threshold: 0.1 });

  return (
    <header ref={ref} className={`contenido-seccion slide-up ${isVisible ? 'visible' : ''}`}>
      <div className="contenido-imagen"></div>
      <div className="contenido-overlay"></div>
      <div className="contenido-tarjeta">
        <h1>Mi colegio, yo elijo la calidad de estudio</h1>
        <p>micolePeru@gmail.com</p>
      </div>
    </header>
  );
}

export default Hero;
