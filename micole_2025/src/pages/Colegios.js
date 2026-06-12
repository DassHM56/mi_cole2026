import { useState } from 'react';
import { Link } from 'react-router-dom';
import useColegios from '../hooks/useColegios';
import ColegioModal from '../components/ColegioModal';
import colegiosService from '../services/colegiosService';

function normalizarColegio(c) {
  return {
    id: c.id,
    nombre: c.nombre || '',
    ubicacion: c.ubicacion || '',
    distrito: c.distrito || '',
    mensualidad_aprox: Number(c.mensualidad_aprox) || 0,
    calificacion_promedio: Number(c.calificacion_promedio) || 0,
    cantidad_resenas: Number(c.cantidad_resenas) || 0,
    descripcion: c.descripcion || '',
    imagen_url: c.imagen_url || '',
    niveles: Array.isArray(c.niveles) ? c.niveles : [],
  };
}

function Colegios() {
  const [busqueda, setBusqueda] = useState('');
  const [distritoSeleccionado, setDistritoSeleccionado] = useState('');
  const [nivelSeleccionado, setNivelSeleccionado] = useState('');
  const [precioMaximo, setPrecioMaximo] = useState('');
  const [calificacionMinima, setCalificacionMinima] = useState('');

  const { colegios, loading, error, actualizarFiltros, refresh } = useColegios();

  const colegiosNormalizados = colegios.map(normalizarColegio);
  const distritos = [...new Set(colegiosNormalizados.map(c => c.distrito).filter(Boolean))];

  const [colegioSeleccionado, setColegioSeleccionado] = useState(null);
  const [modalAbierta, setModalAbierta] = useState(false);

  const [refreshModal, setRefreshModal] = useState(0);

  function recargarModal() {
    setRefreshModal(prev => prev + 1);
  }

  function aplicarFiltros(cambios) {
    actualizarFiltros({
      busqueda,
      distrito: distritoSeleccionado,
      nivel: nivelSeleccionado,
      precioMax: precioMaximo,
      calificacionMin: calificacionMinima,
      ...cambios, // ✅ sobreescribe solo el campo que cambió
    });
  }

  async function abrirModal(colegio) {
    try {
      const detalle = await colegiosService.obtenerPorId(colegio.id);
      setColegioSeleccionado(detalle);
      setModalAbierta(true);
    } catch (error) {
      console.error('Error al cargar detalle del colegio:', error);
    }
  }

  function cerrarModal() {
    setModalAbierta(false);
    setColegioSeleccionado(null);
  }

  return (
    <div className="pagina-colegios pagina-transicion">
      <section className="contenido-seccion" style={{height: '40vh'}}>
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
              onChange={(e) => {
                setBusqueda(e.target.value);
                aplicarFiltros({ busqueda: e.target.value });
              }}
            />
          </div>
          <div className="filtro-distrito">
            <i className="fas fa-map-marker-alt"></i>
            <select
              value={distritoSeleccionado}
              onChange={(e) => {
                setDistritoSeleccionado(e.target.value);
                aplicarFiltros({ distrito: e.target.value });
              }}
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
              onChange={(e) => {
                setNivelSeleccionado(e.target.value);
                aplicarFiltros({ nivel: e.target.value });
              }}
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
              onChange={(e) => {
                setPrecioMaximo(e.target.value);
                aplicarFiltros({ precioMax: e.target.value });
              }}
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
              onChange={(e) => {
                setCalificacionMinima(e.target.value);
                aplicarFiltros({ calificacionMin: e.target.value });
              }}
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
        ) : colegiosNormalizados.length === 0 ? (
          <p className="sin-resultados">No se encontraron colegios con los filtros seleccionados.</p>
        ) : (
          <div className="tarjetas-1">
            {colegiosNormalizados.map((colegio) => (
              <div 
                key={colegio.id} 
                onClick={async () => {
                  await abrirModal(colegio);
                }}
                className="tarjeta-2"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <img 
                  src={colegio.imagen_url.replace('./', '/')}
                  alt={colegio.nombre}
                  onError={(e) => { e.target.onerror = null; e.target.src = '/img/colegio-1.png'; }}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />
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
              </div>
            ))}
          </div>
        )}
      </section>

      <ColegioModal
      abierto={modalAbierta}
      colegio={colegioSeleccionado}
      onClose={cerrarModal}
      onActualizar={recargarModal}
      refreshKey={refreshModal}
      />

    </div>
  );
}

export default Colegios;
