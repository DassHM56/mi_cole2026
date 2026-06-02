import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Academias from './components/Academias';
import SobreNosotros from './components/SobreNosotros';
import Servicios from './components/Servicios';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <main>
        <Academias />
        <SobreNosotros />
        <Servicios />
      </main>
      <Footer />
    </div>
  );
}

export default App;
