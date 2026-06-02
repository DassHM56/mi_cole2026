import Hero from '../components/Hero';
import Academias from '../components/Academias';
import SobreNosotros from '../components/SobreNosotros';
import Servicios from '../components/Servicios';

function Home() {
  return (
    <div className="pagina-transicion">
      <Hero />
      <main>
        <Academias />
        <SobreNosotros />
        <Servicios />
      </main>
    </div>
  );
}

export default Home;
