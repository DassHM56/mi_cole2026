import Hero from '../components/Hero';
import Academias from '../components/Academias';
import SobreNosotros from '../components/SobreNosotros';
import Servicios from '../components/Servicios';

function Home() {
  return (
    <>
      <Hero />
      <main>
        <Academias />
        <SobreNosotros />
        <Servicios />
      </main>
    </>
  );
}

export default Home;
