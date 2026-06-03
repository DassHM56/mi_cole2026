import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useColegios from '../hooks/useColegios';
import useInView from '../hooks/useInView';

function Colegios() {
  const [busqueda, setBusqueda] = useState('');
  const [distritoSeleccionado, setDistritoSeleccionado] = useState('');
  const [nivelSeleccionado, setNivelSeleccionado] = useState('');
  const [precioMaximo, setPrecioMaximo] = useState('');
  const [calificacionMinima, setCalificacionMinima] = useState('');

  const { colegios, loading, error, actualizarFiltros } = useColegios();

  const [refHero, heroVisible] = useInView({ threshold: 0.1 });
  const [refTarjetas, tarjetasVisible] = useInView({ threshold: 0.1 });

  const distritos = [...new Set(colegios.map(c => c.distrito))];

  useEffect(() => {
    const timeout = setTimeout(() => {
      actualizarFiltros({
        busqueda,
        distrito: distritoSeleccionado,
        nivel: nivelSeleccionado,
        precioMax: precioMaximo,
        calificacionMin: calificacionMinima,
      });
    }, 300);
    
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busqueda, distritoSeleccionado, nivelSeleccionado, precioMaximo, calificacionMinima]);

  return (
    <div className="pagina-colegios pagina-transicion">
      <section ref={refHero} className={`contenido-seccion slide-up ${heroVisible ? 'visible' : ''}`} style={{height: '40vh'}}>
        <div className="contenido-imagen" style={{backgroundImage: "url('./img/colegio1.jpg')"}}></div>
        <div className="contenido-overlay"></div>
        <div className="contenido-tarjeta">
          <h1>Los Mejores Colegios del Perú</h1>
          <p>Encuentra la institución educativa ideal para tus hijos</p>
        </div>
      </section>

      <section className="seccion-academias">
        <h2>Colegios Destacados</h2>
        
        <div className="filtros-colegios">
          <div className="filtro-busqueda">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Buscar por nombre del colegio..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div className="filtro-distrito">
            <i className="fas fa-map-marker-alt"></i>
            <select
              value={distritoSeleccionado}
              onChange={(e) => setDistritoSeleccionado(e.target.value)}
            >
              <option value="">Todos los distritos</option>
              {distritos.map((distrito, index) => (
                <option key={index} value={distrito}>
                  {distrito}
                </option>
              ))}
            </select>
          </div>
          <div className="filtro-nivel">
            <i className="fas fa-graduation-cap"></i>
            <select
              value={nivelSeleccionado}
              onChange={(e) => setNivelSeleccionado(e.target.value)}
            >
              <option value="">Todos los niveles</option>
              <option value="Inicial">Inicial</option>
              <option value="Primaria">Primaria</option>
              <option value="Secundaria">Secundaria</option>
            </select>
          </div>
          <div className="filtro-precio">
            <i className="fas fa-dollar-sign"></i>
            <select
              value={precioMaximo}
              onChange={(e) => setPrecioMaximo(e.target.value)}
            >
              <option value="">Cualquier precio</option>
              <option value="800">Hasta S/ 800</option>
              <option value="1000">Hasta S/ 1000</option>
              <option value="1500">Hasta S/ 1500</option>
              <option value="2000">Hasta S/ 2000</option>
            </select>
          </div>
          <div className="filtro-calificacion">
            <i className="fas fa-star"></i>
            <select
              value={calificacionMinima}
              onChange={(e) => setCalificacionMinima(e.target.value)}
            >
              <option value="">Cualquier calificación</option>
              <option value="4">4 estrellas o más</option>
              <option value="4.5">4.5 estrellas o más</option>
              <option value="4.8">4.8 estrellas o más</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="sin-resultados">Cargando colegios...</p>
        ) : error ? (
          <p className="sin-resultados">Error al cargar colegios: {error}</p>
        ) : colegios.length === 0 ? (
          <p className="sin-resultados">No se encontraron colegios con los filtros seleccionados.</p>
        ) : (
          <div ref={refTarjetas} className="tarjetas-1">
            {colegios.map((colegio, index) => (
              <Link 
                key={colegio.id} 
                to={`/colegio/${colegio.id}`}
                className={`tarjeta-2 slide-up ${tarjetasVisible ? 'visible' : ''}`}
                style={{ transitionDelay: `${index * 0.1}s`, textDecoration: 'none', color: 'inherit' }}
              >
                <div 
                  className="imagen-leccion-placeholder"
                  style={{backgroundImage: `url(${colegio.imagen_url})`}}
                ></div>
                <h3>{colegio.nombre}</h3>
                <p style={{padding: '0 20px', fontSize: '0.9em', color: '#666', margin: '0'}}>
                  <i className="fas fa-map-marker-alt" style={{marginRight: '5px', color: '#F39C12'}}></i>
                  {colegio.ubicacion}
                </p>
                <p style={{padding: '10px 20px 5px 20px', fontSize: '0.95em', margin: '0'}}>
                  <strong>Niveles:</strong> {colegio.niveles.join(', ')}
                </p>
                <p style={{padding: '5px 20px', fontSize: '0.95em', margin: '0'}}>
                  <strong>Mensualidad:</strong> S/ {colegio.mensualidad_aprox}
                </p>
                <p style={{padding: '5px 20px 20px 20px', fontSize: '0.95em', margin: '0'}}>
                  <strong>Calificación:</strong> {'⭐'.repeat(Math.floor(colegio.calificacion_promedio))} {colegio.calificacion_promedio}/5
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Colegios;
